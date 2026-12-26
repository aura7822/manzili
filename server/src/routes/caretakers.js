import bcrypt from 'bcryptjs';
import { Router } from 'express';
import { z } from 'zod';
import { query, withTx } from '../db.js';
import { requireRole } from '../middleware/auth.js';
import { PERMISSIONS } from '../middleware/permissions.js';
import { logActivity } from '../services/activity.js';
import { conflict, notFound } from '../util/errors.js';
import { parse, uuid } from '../util/validate.js';

const router = Router();
const managerOnly = requireRole('admin', 'landlord');
const permissionKey = z.enum(PERMISSIONS.map(({ key }) => key));

router.use('/caretakers', managerOnly);

router.get('/caretakers/permissions', (_req, res) => res.json(PERMISSIONS));

router.get('/caretakers', async (req, res) => {
  const params = [];
  const managerFilter = req.user.role === 'admin' ? '' : `WHERE ca.manager_id = $${params.push(req.user.id)}`;
  const { rows } = await query(
    `SELECT u.id, u.email, u.full_name, u.is_active, ca.permissions,
            COALESCE(jsonb_agg(jsonb_build_object('id', p.id, 'name', p.name))
                     FILTER (WHERE p.id IS NOT NULL), '[]'::jsonb) AS properties
       FROM caretaker_access ca
       JOIN users u ON u.id = ca.user_id
       LEFT JOIN caretaker_properties cp ON cp.user_id = u.id
       LEFT JOIN properties p ON p.id = cp.property_id
       ${managerFilter}
      GROUP BY u.id, ca.permissions
      ORDER BY u.full_name`,
    params
  );
  res.json(rows);
});

const caretakerFields = z.object({
  full_name: z.string().trim().min(2).max(150),
  email: z.string().trim().email().max(255),
  password: z.string().min(8).max(128),
  property_ids: z.array(uuid).min(1).max(100),
  permissions: z.array(permissionKey).max(PERMISSIONS.length),
});

async function assertAssignableProperties(user, ids) {
  const unique = [...new Set(ids)];
  if (unique.length !== ids.length) throw conflict('Choose each property only once.');
  if (user.role === 'admin') return unique;
  const { rows } = await query(
    'SELECT id FROM properties WHERE owner_id = $1 AND id = ANY($2::uuid[])',
    [user.id, unique]
  );
  if (rows.length !== unique.length) throw notFound('One or more selected properties are not yours.');
  return unique;
}

router.post('/caretakers', async (req, res) => {
  const body = parse(caretakerFields, req.body);
  const propertyIds = await assertAssignableProperties(req.user, body.property_ids);
  const existing = await query('SELECT id FROM users WHERE lower(email) = lower($1)', [body.email]);
  if (existing.rowCount) throw conflict('An account with that email already exists.');

  const passwordHash = await bcrypt.hash(body.password, 12);
  const caretaker = await withTx(async (db) => {
    const { rows } = await db.query(
      `INSERT INTO users (email, password_hash, full_name, role)
       VALUES ($1, $2, $3, 'caretaker') RETURNING id, email, full_name, role, is_active`,
      [body.email, passwordHash, body.full_name]
    );
    const user = rows[0];
    await db.query(
      'INSERT INTO caretaker_access (user_id, manager_id, permissions) VALUES ($1, $2, $3::jsonb)',
      [user.id, req.user.id, JSON.stringify([...new Set(body.permissions)])]
    );
    for (const propertyId of propertyIds) {
      await db.query('INSERT INTO caretaker_properties (user_id, property_id) VALUES ($1, $2)', [user.id, propertyId]);
    }
    return user;
  });

  await logActivity({ category: 'auth', action: 'caretaker_created', message: `${caretaker.full_name} was added as a caretaker.`, actorId: req.user.id });
  res.status(201).json({ ...caretaker, permissions: [...new Set(body.permissions)], property_ids: propertyIds });
});

router.patch('/caretakers/:id', async (req, res) => {
  const body = parse(
    z.object({ property_ids: z.array(uuid).min(1).max(100), permissions: z.array(permissionKey).max(PERMISSIONS.length) }),
    req.body
  );
  const ids = await assertAssignableProperties(req.user, body.property_ids);
  const params = [req.params.id];
  if (req.user.role !== 'admin') params.push(req.user.id);
  const managerFilter = req.user.role === 'admin' ? '' : 'AND ca.manager_id = $2';
  const found = await query(
    `SELECT ca.user_id FROM caretaker_access ca JOIN users u ON u.id = ca.user_id
      WHERE ca.user_id = $1 AND u.role = 'caretaker' ${managerFilter}`,
    params
  );
  if (!found.rowCount) throw notFound('We could not find that caretaker.');

  await withTx(async (db) => {
    await db.query('UPDATE caretaker_access SET permissions = $2::jsonb, updated_at = now() WHERE user_id = $1', [req.params.id, JSON.stringify([...new Set(body.permissions)])]);
    await db.query('DELETE FROM caretaker_properties WHERE user_id = $1', [req.params.id]);
    for (const propertyId of ids) {
      await db.query('INSERT INTO caretaker_properties (user_id, property_id) VALUES ($1, $2)', [req.params.id, propertyId]);
    }
  });
  await logActivity({ category: 'auth', action: 'caretaker_access_updated', message: `Access settings for caretaker ${req.params.id} were updated.`, actorId: req.user.id });
  res.json({ id: req.params.id, permissions: [...new Set(body.permissions)], property_ids: ids });
});

router.delete('/caretakers/:id', async (req, res) => {
  const params = [req.params.id];
  if (req.user.role !== 'admin') params.push(req.user.id);
  const managerFilter = req.user.role === 'admin' ? '' : 'AND ca.manager_id = $2';
  const result = await query(
    `UPDATE users u SET is_active = FALSE, updated_at = now()
       FROM caretaker_access ca
      WHERE u.id = ca.user_id AND ca.user_id = $1 AND u.role = 'caretaker' ${managerFilter}
      RETURNING u.id`,
    params
  );
  if (!result.rowCount) throw notFound('We could not find that caretaker.');
  await query('UPDATE caretaker_access SET permissions = \'[]\'::jsonb, updated_at = now() WHERE user_id = $1', [req.params.id]);
  await query('DELETE FROM caretaker_properties WHERE user_id = $1', [req.params.id]);
  await logActivity({ category: 'auth', action: 'caretaker_disabled', message: `Caretaker account ${req.params.id} was disabled.`, actorId: req.user.id });
  res.json({ disabled: true, id: req.params.id });
});

export default router;