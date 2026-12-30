-- Additive, no record updates or permissions changes.
SET LOCAL lock_timeout = '5s';
ALTER TABLE public.collaboration_requests
  ADD COLUMN referral_department text,
  DROP CONSTRAINT collaboration_requests_request_type_check,
  ADD CONSTRAINT collaboration_requests_request_type_check
    CHECK (request_type IN ('unclassified','commercial','employment','agency','referral')),
  ADD CONSTRAINT collaboration_requests_referral_department_check
    CHECK ((request_type = 'referral' AND referral_department IS NOT NULL AND referral_department IN ('support','operations'))
      OR (request_type <> 'referral' AND referral_department IS NULL));
