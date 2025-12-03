use portfolio_db;
CREATE TABLE IF NOT EXISTS `portfolio_db`.`Admin` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `username` VARCHAR(50) NOT NULL,
  `password` VARCHAR(255) NOT NULL,
  `name` VARCHAR(100) NOT NULL,
  `job_title` VARCHAR(100) NOT NULL,
  `about_me` TEXT NOT NULL,
  `email` VARCHAR(100) NOT NULL,
  `github_url` VARCHAR(255) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `email_UNIQUE` (`email` ASC) VISIBLE);
CREATE TABLE IF NOT EXISTS `portfolio_db`.`Projects` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `title` VARCHAR(150) NOT NULL,
  `description` TEXT NOT NULL,
  `start_date` DATE NOT NULL,
  `end_date` DATE NOT NULL,
  `imate_url` VARCHAR(255) NOT NULL,
  `github_repo` VARCHAR(255) NOT NULL,
  `display_order` INT NOT NULL,
  PRIMARY KEY (`id`));
CREATE TABLE IF NOT EXISTS `portfolio_db`.`Skills` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(50) NOT NULL,
  `category` VARCHAR(50) NOT NULL,
  PRIMARY KEY (`id`));
CREATE TABLE IF NOT EXISTS `portfolio_db`.`ProjectSkills` (
  `Projects_id` INT NOT NULL,
  `Skills_id` INT NOT NULL,
  INDEX `fk_ProjectSkills_Projects_idx` (`Projects_id` ASC) VISIBLE,
  INDEX `fk_ProjectSkills_Skills1_idx` (`Skills_id` ASC) VISIBLE,
  CONSTRAINT `fk_ProjectSkills_Projects`
    FOREIGN KEY (`Projects_id`)
    REFERENCES `portfolio_db`.`Projects` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_ProjectSkills_Skills1`
    FOREIGN KEY (`Skills_id`)
    REFERENCES `portfolio_db`.`Skills` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION);
insert into admin(username, password, name, job_title, about_me, email, github_url) 
values('MasterUser','masteruser1234 ', '유저', '직업 비공개', '포트폴리오입니다.','test@example.com','https://github.com/');
select * from admin;
Update admin Set password = 'Bcrypt라는 알고리즘으로 암호화(해싱)된 비밀번호 (해당 컴퓨터에 발급 받은 후 ''여기에 입력할것)' where id = 1;