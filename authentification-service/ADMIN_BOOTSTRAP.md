# Admin Bootstrap And Recovery

## Recommended deployment environment variables

Set these values explicitly in your deployed auth service:

```env
SPRING_PROFILES_ACTIVE=railway
SECURITY_JWT_SECRET_KEY=<shared-strong-secret>
SECURITY_JWT_ISSUER=<your-auth-service-url>

APP_ADMIN_ENABLED=false
APP_ADMIN_BOOTSTRAP_MODE=DISABLED
APP_ADMIN_EMAIL=<your-admin-email>
APP_ADMIN_PASSWORD=<only-set-temporarily-when-bootstrapping>
APP_ADMIN_ROLES=ADMINISTRATEUR
```

Use bootstrap only during an intentional admin recovery:

- `APP_ADMIN_BOOTSTRAP_MODE=CREATE_IF_MISSING`: create the admin only if it does not already exist.
- `APP_ADMIN_BOOTSTRAP_MODE=UPSERT`: create the admin if missing, or reset its password and roles if it already exists.

After recovery, set `APP_ADMIN_BOOTSTRAP_MODE=DISABLED` again and redeploy.

## SQL checks

Verify whether the admin exists:

```sql
select id, email, enabled
from users
where email = '<your-admin-email>';
```

Verify the admin roles:

```sql
select ur.role
from user_roles ur
join users u on u.id = ur.user_id
where u.email = '<your-admin-email>';
```

## Safe password reset SQL

The `users.password` column stores a BCrypt hash, not the plain text password.
Generate a BCrypt hash for your new password, then run:

```sql
update users
set password = '<bcrypt-hash-for-your-new-password>',
    enabled = true
where email = '<your-admin-email>';
```

If you also need to force the administrator role:

```sql
delete from user_roles
where user_id = (select id from users where email = '<your-admin-email>');

insert into user_roles (user_id, role)
select id, 'ROLE_ADMINISTRATEUR'
from users
where email = '<your-admin-email>';
```

## One-time bootstrap recovery

If you prefer not to run SQL manually:

1. Set `APP_ADMIN_EMAIL` to the admin you want.
2. Set `APP_ADMIN_PASSWORD` to a new strong password.
3. Set `APP_ADMIN_BOOTSTRAP_MODE=UPSERT`.
4. Redeploy the service once.
5. Log in with that admin account.
6. Set `APP_ADMIN_BOOTSTRAP_MODE=DISABLED`.
7. Redeploy again.
