CREATE TABLE `parcours` (
	`id` int AUTO_INCREMENT NOT NULL,
	`formationId` int NOT NULL,
	`name` varchar(255) NOT NULL,
	`level` varchar(100) NOT NULL,
	`responsibleName` varchar(255),
	`responsibleEmail` varchar(255),
	`responsiblePhone` varchar(50),
	`description` text,
	`order` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `parcours_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `formations` ADD `image` varchar(500);--> statement-breakpoint
ALTER TABLE `formations` ADD `websiteUrl` varchar(255);--> statement-breakpoint
ALTER TABLE `formations` ADD `responsibleName` varchar(255);--> statement-breakpoint
ALTER TABLE `formations` ADD `responsibleEmail` varchar(255);--> statement-breakpoint
ALTER TABLE `formations` ADD `responsiblePhone` varchar(50);--> statement-breakpoint
ALTER TABLE `formations` ADD `sectors` text;--> statement-breakpoint
ALTER TABLE `parcours` ADD CONSTRAINT `parcours_formationId_formations_id_fk` FOREIGN KEY (`formationId`) REFERENCES `formations`(`id`) ON DELETE no action ON UPDATE no action;