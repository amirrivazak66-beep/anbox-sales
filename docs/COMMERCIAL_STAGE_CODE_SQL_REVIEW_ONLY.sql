-- REVIEW ONLY: no execution against production until separate explicit approval.
-- Existing sales_stage is deliberately unchanged. No backfill or role changes.
BEGIN;
ALTER TABLE public.collaboration_requests
  ADD COLUMN commercial_stage_code smallint;
ALTER TABLE public.collaboration_requests
  ADD CONSTRAINT collaboration_commercial_stage_code_check
  CHECK (commercial_stage_code IS NULL OR
    (request_type IS NOT NULL AND request_type = 'commercial'
      AND commercial_stage_code BETWEEN 1 AND 6));
COMMENT ON COLUMN public.collaboration_requests.commercial_stage_code
  IS 'Explicit standardized commercial sales stage, codes 1–6. Legacy sales_stage and notes remain unchanged.';
COMMIT;
