import { MigrationInterface, QueryRunner } from 'typeorm';

/**
 * Speeds up the two hot order queries:
 *  - GET /orders/held   → WHERE status = 'hold' ORDER BY createdAt DESC
 *  - GET /orders/sales  → WHERE status = 'completed' AND createdAt >= :start
 */
export class AddOrderStatusIndex1750000000000 implements MigrationInterface {
  name = 'AddOrderStatusIndex1750000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "IDX_orders_status_createdAt" ON "orders" ("status", "createdAt")`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX IF EXISTS "IDX_orders_status_createdAt"`);
  }
}
