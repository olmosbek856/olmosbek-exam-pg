export const USERS = `
select
	u.id,
	u.email,
	u.is_admin
from users u
order by u.id
offset ( $1 - 1 ) * $2 limit $2
;
`;

export const USER_BY_ID = `
select
	u.id,
	u.email,
	u.is_admin
from users u
where u.id = $1
limit 1
;
`;

export const USERS_ALL = `
select
	u.id,
	u.email,
	u.is_admin
from users u
order by u.id
;
`;

export const USER_BY_EMAIL = `
select
	u.id,
	u.email,
	u.password,
	u.is_admin
from users u
where u.email = $1
limit 1
;
`;

export const CREATE_USER = `
insert into users ( email, password, is_admin )
values ( $1, $2, $3 )
return id, email, is_admin
;
`;
