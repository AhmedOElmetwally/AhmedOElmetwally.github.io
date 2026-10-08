-- SQLite; each row is one issue, contact_count counts contacts on that issue.
SELECT category, COUNT(*) AS cases,
 ROUND(100.0*SUM(contact_count>1)/COUNT(*),1) AS repeat_issue_pct,
 ROUND(AVG(handling_minutes),2) AS mean_handling_minutes_per_contact,
 ROUND(AVG(NULLIF(resolution_hours,'')),2) AS closed_case_mean_resolution_hours
FROM cases GROUP BY category ORDER BY cases DESC;
-- Closed-only resolution is subject to survivorship bias; open cases excluded.
SELECT status, COUNT(*) AS cases FROM cases GROUP BY status;
