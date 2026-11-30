alter table public.enquiries
  drop constraint enquiries_area_check,
  add constraint enquiries_area_check
    check (area in ('general', 'wellbeing', 'consulting', 'workforce', 'education', 'ayushLondon', 'ayushMontenegro'));
