CREATE TABLE `splits` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`imageUrls` text NOT NULL,
	`people` text NOT NULL,
	`items` text NOT NULL,
	`createdAt` integer NOT NULL
);
