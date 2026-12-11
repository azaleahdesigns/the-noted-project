-- phpMyAdmin SQL Dump
-- version 4.7.0
-- https://www.phpmyadmin.net/
--
-- Host: localhost:8889
-- Generation Time: Dec 11, 2026 at 09:00 AM
-- Server version: 5.6.34-log
-- PHP Version: 7.1.5

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET AUTOCOMMIT = 0;
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `abw_noted_project`
--

-- --------------------------------------------------------

--
-- Table structure for table `books`
--

CREATE TABLE `books` (
  `id` int(11) NOT NULL,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `author` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `year` smallint(6) NOT NULL,
  `genre` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `summary` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `verdict` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `cover_image` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `moodboard_image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `tarot_card` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `astro_sign` varchar(30) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `movie` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `song` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `recovery_days` tinyint(4) DEFAULT NULL,
  `mood_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `books`
--

INSERT INTO `books` (`id`, `title`, `author`, `year`, `genre`, `summary`, `verdict`, `cover_image`, `moodboard_image`, `tarot_card`, `astro_sign`, `movie`, `song`, `recovery_days`, `mood_id`, `user_id`) VALUES
(1, 'Lola in the Mirror', 'Trent Dalton', 2023, 'literary fiction, magical realism, crime, coming-of-age, romance', 'A girl with no name lives in a hearse in a Brisbane junkyard with her mother, who is very much on the run. Her only confidant is Lola, the girl in the mirror, and all she wants is to become a great artist. Then the city\'s criminal underworld comes knocking, and art might be the only way out. Grim and dreamy at once, like a fairytale written on the back of a police report.', 'it made me want to buy oil paints I\'ll never open.', 'lola-in-the-mirror.webp', 'moodboard-lola-in-the-mirror.webp', 'the star', 'pisces', 'Amélie meets The Florida Project', 'Florence + the Machine', 9, 3, 1),
(2, 'Everything I Know About Love', 'Dolly Alderton', 2018, 'memoir, humour, essays', 'Dolly Alderton\'s real twenties in London: terrible dates, worse hangovers, house parties, and recipes written for heartbreak. In the end it reveals the great love story was the friends on the kitchen floor all along. Funny, sad and very British, like a voice note from your smartest friend.', 'I texted three friends \"i love you\" mid-chapter and only one of them was worried.', 'everything-i-know-about-love.webp', 'moodboard-everything-i-know-about-love.webp', 'three of cups', 'sagittarius', 'Frances Ha (with Fleabag energy)', 'Lily Allen, Alright, Still era', 8, 1, 1),
(3, 'Bunny', 'Mona Awad', 2019, 'dark comedy, gothic satire, dark academia, magical realism', 'Samantha is a scholarship outsider in an elite writing MFA. She despises the clique of sickly-sweet rich girls who call each other “Bunny,” right up until they invite her in. What happens in their secret workshop is pastel, cursed and impossible to un-read. Dark academia dipped in frosting, then set on fire.', 'I haven\'t looked at a rabbit the same way since.', 'bunny.webp', 'moodboard-bunny.webp', 'the devil', 'gemini', 'Heathers × Jennifer’s Body', 'Marina, Electra Heart era', 10, 2, 1),
(4, 'Cleopatra and Frankenstein', 'Coco Mellors', 2022, 'contemporary literary fiction, relationship drama', 'Cleo is a broke British painter in New York whose visa is about to expire. Frank is older, richer and very charming. They meet on New Year\'s Eve and get married almost immediately, and that\'s where the trouble starts. As the marriage cracks, the damage spreads to everyone around them. Glamorous, messy, and it stings like the night after a great party.', 'I romanticized a terrible decision and then journaled about it.', 'cleopatra-and-frankenstein.webp', 'moodboard-cleopatra-and-frankenstein.webp', 'the tower', 'aries', 'Marriage Story, but make it a New Year’s party', 'Lana Del Rey', 7, 1, 1),
(5, 'All the Missing Girls', 'Megan Miranda', 2016, 'mystery thriller, psychological suspense', 'Ten years after her best friend vanished, Nic goes home to a small town that never stopped whispering. Then another girl disappears. The story runs backwards, day by day, so every reveal rearranges the last. Humid, paranoid and full of people who know more than they\'re saying.', 'I flipped back to the start the second I finished, then stared at a wall for a while.', 'all-the-missing-girls.webp', 'moodboard-all-the-missing-girls.webp', 'the hanged man', 'scorpio', 'Sharp Objects meets Gone Girl', 'Taylor Swift, folklore / evermore era', 6, 2, 1);

-- --------------------------------------------------------

--
-- Table structure for table `moods`
--

CREATE TABLE `moods` (
  `id` int(11) NOT NULL,
  `name` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tarot_card` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tarot_numeral` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `sort_order` tinyint(4) NOT NULL DEFAULT '0'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `moods`
--

INSERT INTO `moods` (`id`, `name`, `tarot_card`, `tarot_numeral`, `description`, `sort_order`) VALUES
(1, 'love', 'the lovers', 'VI', 'choosing with your heart, not your head. soulmates, situationships & the friend asleep on your couch.', 1),
(2, 'discovery', 'the moon', 'XVIII', 'secrets, illusions and the things we bury. not everything soft is safe.', 2),
(3, 'coming-of-age', 'the fool', '0', 'the leap before you’re ready. new beginnings, naive bravery, growing up out loud.', 3);

-- --------------------------------------------------------

--
-- Table structure for table `notes`
--

CREATE TABLE `notes` (
  `id` int(11) NOT NULL,
  `body` varchar(400) COLLATE utf8mb4_unicode_ci NOT NULL,
  `signature` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'anon',
  `colour` enum('yellow','pink','blue') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'yellow',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `notes`
--

INSERT INTO `notes` (`id`, `body`, `signature`, `colour`, `created_at`) VALUES
(1, 'bunny made me scared of cupcakes. 10/10.', '@readsinthebath', 'yellow', '2026-12-11 07:17:31'),
(2, 'finished all the missing girls & called my childhood best friend at 2am', 'k.', 'pink', '2026-12-11 07:17:31'),
(3, 'everything i know about love is my roman empire', 'jess', 'blue', '2026-12-11 07:17:31'),
(4, 'add my year of rest and relaxation next era pls', 'anon', 'yellow', '2026-12-11 07:17:31'),
(5, 'lola in the mirror made me cry on the skytrain', 'm.', 'pink', '2026-12-11 07:17:31'),
(6, 'cleo & frank: a cautionary tale i will ignore', 'r.', 'blue', '2026-12-11 07:17:31'),
(7, 'the looking glass era is my villain origin story', 'anon', 'yellow', '2026-12-11 07:17:31');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `email`, `password`, `created_at`) VALUES
(1, 'curator@noted.test', '$2b$10$44W18as3CT5xFHPhF/rDceA7IRKHtdPi3/8JyShXfByQLLsWBk.wS', '2026-12-11 07:17:31');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `books`
--
ALTER TABLE `books`
  ADD PRIMARY KEY (`id`),
  ADD KEY `mood_id` (`mood_id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `moods`
--
ALTER TABLE `moods`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`);

--
-- Indexes for table `notes`
--
ALTER TABLE `notes`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `books`
--
ALTER TABLE `books`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;
--
-- AUTO_INCREMENT for table `moods`
--
ALTER TABLE `moods`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;
--
-- AUTO_INCREMENT for table `notes`
--
ALTER TABLE `notes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;
--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;
--
-- Constraints for dumped tables
--

--
-- Constraints for table `books`
--
ALTER TABLE `books`
  ADD CONSTRAINT `fk_books_mood` FOREIGN KEY (`mood_id`) REFERENCES `moods` (`id`),
  ADD CONSTRAINT `fk_books_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
