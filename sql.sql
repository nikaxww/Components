create database marigold_recording;

use marigold_recording;

create table role(
  id int primary key auto_increment,
  code varchar(255) not null,
  name varchar(255) not null
);

create table user(
  id int primary key auto_increment,
  id_role int not null,
  login varchar(255) not null,
  password varchar(255) not null,
  full_name varchar(255) not null,
  phone varchar(255) not null,
  foreign key (id_role) references role(id)
);

create table master(
  id int primary key auto_increment,
  name varchar(255) not null
);

create table status(
  id int primary key auto_increment,
  code varchar(255) not null,
  name varchar(255) not null
);

create table request(
  id int primary key auto_increment,
  id_user int not null,
  id_master int not null,
  id_status int not null,
  booking_datetime datetime,
  foreign key (id_user) references user(id),
  foreign key (id_master) references master(id),
  foreign key (id_status) references status(id)
);

-- ========================
-- ДАННЫЕ: РОЛИ
-- ========================
INSERT INTO role (id, code, name) VALUES
(1, 'user', 'Зарегистрированный пользователь'),
(2, 'admin', 'Администратор');

-- ========================
-- ДАННЫЕ: СТАТУСЫ
-- ========================
INSERT INTO status (id, code, name) VALUES
(1, 'new', 'Новое'),
(3, 'canceled', 'Отменено'),
(4, 'confirmed', 'Подтверждено');

-- ========================
-- ДАННЫЕ: МАСТЕРА
-- ========================
INSERT INTO master (id, name) VALUES
(1, 'Иванова Д.Д.');

-- ========================
-- ДАННЫЕ: ПОЛЬЗОВАТЕЛИ
-- ========================
INSERT INTO user (id, id_role, login, password, full_name, phone) VALUES
(3, 1, 'user', 'user', 'Иванов Иван Иванович', '91111111111'),
(5, 2, 'beauty', 'pass', 'Админ', '91111111111');

-- ========================
-- ДАННЫЕ: ЗАЯВКИ
-- ========================
INSERT INTO request (id, id_user, id_master, id_status, booking_datetime) VALUES
(3, 3, 1, 1, '2023-08-21 10:00:00');

-- ========================
-- ПРОВЕРОЧНЫЕ ЗАПРОСЫ
-- ========================
select * from user;
select * from master;
select * from request;
select * from role;
select * from status;