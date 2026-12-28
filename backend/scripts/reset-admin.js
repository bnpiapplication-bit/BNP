const Database = require('better-sqlite3');
const bcrypt = require('bcryptjs');
const path = require('path');

const dbPath = path.join(__dirname, '..', '.tmp', 'data.db');
const db = new Database(dbPath);

const newPassword = 'Admin@12345';
const hash = bcrypt.hashSync(newPassword, 10);

// 1. Update user 1 (brandbuzzersocial@gmail.com)
db.prepare(`
  UPDATE admin_users 
  SET password = ?, is_active = 1, blocked = 0 
  WHERE id = 1
`).run(hash);

// 2. Check if admin@bnpinteriors.com already exists
const existingAdmin = db.prepare("SELECT * FROM admin_users WHERE email = 'admin@bnpinteriors.com'").get();
if (!existingAdmin) {
  const now = Date.now();
  const insertUser = db.prepare(`
    INSERT INTO admin_users (
      id, document_id, firstname, lastname, username, email, password,
      reset_password_token, reset_password_token_expires_at, registration_token,
      is_active, blocked, prefered_language, created_at, updated_at, published_at,
      created_by_id, updated_by_id, locale
    ) VALUES (
      2, 'bnpadmin0000000000000000', 'BNP', 'Admin', NULL, 'admin@bnpinteriors.com', ?,
      NULL, NULL, NULL,
      1, 0, NULL, ?, ?, ?,
      NULL, NULL, NULL
    )
  `);
  insertUser.run(hash, now, now, now);

  // Link role 1 (Super Admin) to user 2
  const maxLnkId = db.prepare("SELECT MAX(id) as maxId FROM admin_users_roles_lnk").get().maxId || 1;
  db.prepare(`
    INSERT INTO admin_users_roles_lnk (id, user_id, role_id, role_ord, user_ord)
    VALUES (?, 2, 1, 1, 1)
  `).run(maxLnkId + 1);

  console.log('✅ Created admin@bnpinteriors.com with Super Admin role.');
} else {
  db.prepare("UPDATE admin_users SET password = ?, is_active = 1, blocked = 0 WHERE email = 'admin@bnpinteriors.com'").run(hash);
  console.log('✅ Updated existing admin@bnpinteriors.com password.');
}

console.log('Current Admin Users:');
const allUsers = db.prepare("SELECT id, firstname, lastname, email, is_active, blocked FROM admin_users").all();
console.log(allUsers);
