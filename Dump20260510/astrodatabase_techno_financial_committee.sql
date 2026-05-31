-- MySQL dump 10.13  Distrib 8.0.44, for Win64 (x86_64)
--
-- Host: localhost    Database: astrodatabase
-- ------------------------------------------------------
-- Server version	8.0.44

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `techno_financial_committee`
--

DROP TABLE IF EXISTS `techno_financial_committee`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `techno_financial_committee` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `employee_id` varchar(50) DEFAULT NULL,
  `member_name` varchar(200) NOT NULL,
  `designation` varchar(200) DEFAULT NULL,
  `email_address` varchar(200) DEFAULT NULL,
  `role` varchar(20) NOT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `created_by` varchar(100) DEFAULT NULL,
  `created_date` datetime DEFAULT NULL,
  `updated_date` datetime DEFAULT NULL,
  `committee_type` varchar(10) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `techno_financial_committee`
--

LOCK TABLES `techno_financial_committee` WRITE;
/*!40000 ALTER TABLE `techno_financial_committee` DISABLE KEYS */;
INSERT INTO `techno_financial_committee` VALUES (1,176,'E1157','Rajat Kumar','MANAGER','ritwiksinghkkc@gmail.com','CHAIRMAN',1,NULL,'2026-04-05 07:02:12','2026-04-05 07:02:48','STEC_I'),(2,178,'E1159','Krishna Kumar','MANAGER','ritwiksinghkkc@gmail.com','MEMBER',1,NULL,'2026-04-05 07:02:42','2026-04-05 07:02:42','STEC_I'),(3,179,'E1160','Raghav Kumar','MANAGER','ritwiksinghkkc@gmail.com','MEMBER',1,NULL,'2026-04-05 07:04:05','2026-04-05 07:04:05','STEC_I'),(4,177,'E1158','Ship Kumar','Co Chair','abhinay@gazelle.in','CO_CHAIRMAN',1,NULL,'2026-04-12 08:04:21','2026-04-12 08:04:21','STEC_I'),(5,182,'E2001','Alex James','Chair','ritwiksinghkkc@gmail.com','CHAIRMAN',1,NULL,'2026-04-12 08:04:54','2026-04-12 08:04:54','STEC_II'),(6,175,'E1156','Ba Kumar','Co Chair','abhinay@gazelle.in','CO_CHAIRMAN',1,NULL,'2026-04-12 08:05:14','2026-04-12 08:05:14','STEC_II'),(7,178,'E1159','Krishna Kumar','MANAGER','ritwiksinghkkc@gmail.com','MEMBER',1,NULL,'2026-04-18 23:34:07','2026-04-18 23:34:07','STEC_II'),(8,179,'E1160','Raghav Kumar','MANAGER','ritwiksinghkkc@gmail.com','MEMBER',1,NULL,'2026-04-18 23:34:07','2026-04-18 23:34:07','STEC_II');
/*!40000 ALTER TABLE `techno_financial_committee` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-05-10 22:20:58
