drop table if exists checkins;
drop table if exists routines;

create TABLE routines(
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE table checkins(
  id serial primary key,
  routine_id integer not null references routines(id) on delete cascade,
  check_date date not null,
  unique(routine_id,check_date)
);