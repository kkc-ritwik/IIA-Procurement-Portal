-- ============================================================
-- V1: Add STEC columns to existing tables
-- Compatible with MySQL 5.7+ (no IF NOT EXISTS on ALTER TABLE)
-- Both tables already exist (created by Hibernate ddl-auto=update).
-- Just run the ALTERs below; ignore "Duplicate column name" warnings —
-- they simply mean Hibernate already added that column. That is fine.
-- ============================================================

USE astrodatabase;

-- ─── tender_evaluation: new evaluation-flow columns ────────────────────────

ALTER TABLE `tender_evaluation`
    ADD COLUMN `evaluation_status` VARCHAR(30) DEFAULT 'PENDING_TECHNICAL'
        COMMENT 'PENDING_TECHNICAL|PENDING_FINANCIAL|PENDING_APPROVAL|PENDING_SPO_APPROVAL|PENDING_DIRECTOR_APPROVAL|APPROVED|REJECTED';

ALTER TABLE `tender_evaluation`
    ADD COLUMN `bid_type` VARCHAR(20) DEFAULT NULL
        COMMENT 'SINGLE_BID or DOUBLE_BID';

ALTER TABLE `tender_evaluation`
    ADD COLUMN `amount_category` VARCHAR(30) DEFAULT NULL
        COMMENT 'UNDER_10_LAKH|ABOVE_10_LAKH_UPTO_50_LAKH|ABOVE_50_LAKH_UPTO_1_CRORE|ABOVE_1_CRORE';

ALTER TABLE `tender_evaluation`
    ADD COLUMN `indent_category` VARCHAR(20) DEFAULT NULL
        COMMENT 'SINGLE_INDENT or MULTIPLE_INDENT';

ALTER TABLE `tender_evaluation`
    ADD COLUMN `approved_vendor_id` VARCHAR(100) DEFAULT NULL;

ALTER TABLE `tender_evaluation`
    ADD COLUMN `approved_vendor_name` VARCHAR(300) DEFAULT NULL;

ALTER TABLE `tender_evaluation`
    ADD COLUMN `approval_remarks` VARCHAR(1000) DEFAULT NULL;

ALTER TABLE `tender_evaluation`
    ADD COLUMN `vendor_portal_registered` TINYINT(1) DEFAULT 0;

ALTER TABLE `tender_evaluation`
    ADD COLUMN `total_tender_value` DECIMAL(18,2) DEFAULT NULL;

-- ─── vendor_quotation_against_tender: double-bid / financial-visibility ─────

ALTER TABLE `vendor_quotation_against_tender`
    ADD COLUMN `technical_status` VARCHAR(20) DEFAULT 'PENDING'
        COMMENT 'PENDING|APPROVED|REJECTED – for DOUBLE_BID only';

ALTER TABLE `vendor_quotation_against_tender`
    ADD COLUMN `technical_remarks` VARCHAR(1000) DEFAULT NULL;

ALTER TABLE `vendor_quotation_against_tender`
    ADD COLUMN `technical_evaluated_by` INT DEFAULT NULL;

ALTER TABLE `vendor_quotation_against_tender`
    ADD COLUMN `technical_evaluated_date` DATETIME DEFAULT NULL;

ALTER TABLE `vendor_quotation_against_tender`
    ADD COLUMN `financial_bid_visible` TINYINT(1) DEFAULT 0
        COMMENT '1 = price bid visible to evaluator';

ALTER TABLE `vendor_quotation_against_tender`
    ADD COLUMN `rank` INT DEFAULT NULL
        COMMENT 'L1/L2/L3 rank after financial evaluation';

-- ─── techno_financial_committee: add committee_type if not yet present ───────

ALTER TABLE `techno_financial_committee`
    ADD COLUMN `committee_type` VARCHAR(10) DEFAULT NULL
        COMMENT 'STEC_I or STEC_II';
