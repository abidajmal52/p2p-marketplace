CREATE EXTENSION IF NOT EXISTS btree_gist;

ALTER TABLE "CalendarBlock"
  ADD CONSTRAINT calendar_block_no_overlap
  EXCLUDE USING gist (
    "listingId" WITH =,
    daterange(("startDate"::date), ("endDate"::date), '[]') WITH &&
  )
  WHERE ("status" IN ('HOLD', 'BOOKED'));

CREATE OR REPLACE FUNCTION prevent_handover_log_mutation()
RETURNS trigger AS $$
BEGIN
  RAISE EXCEPTION 'handover_logs is immutable';
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER handover_logs_immutable
BEFORE UPDATE OR DELETE ON "HandoverLog"
FOR EACH ROW EXECUTE FUNCTION prevent_handover_log_mutation();

CREATE OR REPLACE FUNCTION prevent_agreement_mutation()
RETURNS trigger AS $$
BEGIN
  RAISE EXCEPTION 'agreement_acceptances is immutable';
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER agreement_acceptances_immutable
BEFORE UPDATE OR DELETE ON "AgreementAcceptance"
FOR EACH ROW EXECUTE FUNCTION prevent_agreement_mutation();
