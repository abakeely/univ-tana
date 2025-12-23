CREATE TABLE `content_blocks` (
	`id` int AUTO_INCREMENT NOT NULL,
	`formationId` int NOT NULL,
	`type` varchar(50) NOT NULL,
	`content` text,
	`metadata` text,
	`order` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `content_blocks_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `content_blocks` ADD CONSTRAINT `content_blocks_formationId_formations_id_fk` FOREIGN KEY (`formationId`) REFERENCES `formations`(`id`) ON DELETE no action ON UPDATE no action;