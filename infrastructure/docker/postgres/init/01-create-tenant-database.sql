SELECT 'CREATE DATABASE erp_tenant_shared'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'erp_tenant_shared')\gexec
