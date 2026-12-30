SET LOCAL lock_timeout = '5s';
ALTER TABLE public.collaboration_requests DROP CONSTRAINT collaboration_requests_request_type_check, ADD CONSTRAINT collaboration_requests_request_type_check CHECK (request_type IN ('unclassified','commercial','employment','agency'));
