# BattleMetrics API Coverage

Generated from `src/endpoints.ts`. Keep this table aligned with the BattleMetrics developer documentation when endpoints change.

| Docs section | Method | Path | Wrapper method | Live secret gate | Status |
| --- | --- | --- | --- | --- | --- |
| Ban Create | POST | `/bans` | `bans.create` | BM_TOKEN, BM_TEST_ORG_ID or BM_TEST_SERVER_ID | Implemented |
| Ban Import | POST | `/bans/import` | `bans.import` | BM_TOKEN, BM_TEST_BAN_LIST_ID | Implemented |
| Ban Export | GET | `/bans/export` | `bans.export` | BM_TOKEN, BM_TEST_BAN_LIST_ID | Implemented |
| Ban Delete | DELETE | `/bans/{banId}` | `bans.delete` | BM_TOKEN, BM_TEST_MUTATION_BAN_ID | Implemented |
| Ban Info | GET | `/bans/{banId}` | `bans.info` | BM_TOKEN, BM_TEST_BAN_ID | Implemented |
| Ban List | GET | `/bans` | `bans.list` | BM_TOKEN | Implemented |
| Ban Update | PATCH | `/bans/{banId}` | `bans.update` | BM_TOKEN, BM_TEST_MUTATION_BAN_ID | Implemented |
| Ban List Exemption Create | POST | `/bans/{banId}/relationships/exemptions` | `banListExemptions.create` | BM_TOKEN, BM_TEST_MUTATION_BAN_ID | Implemented |
| Ban List Exemption Read | GET | `/bans/{banId}/relationships/exemptions/{banExemptionId}` | `banListExemptions.read` | BM_TOKEN, BM_TEST_BAN_ID, BM_TEST_BAN_EXEMPTION_ID | Implemented |
| Ban List Exemption List Exemptions | GET | `/bans/{banId}/relationships/exemptions` | `banListExemptions.list` | BM_TOKEN, BM_TEST_BAN_ID | Implemented |
| Ban List Exemption Update | PATCH | `/bans/{banId}/relationships/exemptions` | `banListExemptions.update` | BM_TOKEN, BM_TEST_MUTATION_BAN_ID | Implemented |
| Ban List Exemption Delete | DELETE | `/bans/{banId}/relationships/exemptions` | `banListExemptions.delete` | BM_TOKEN, BM_TEST_MUTATION_BAN_ID | Implemented |
| Ban List Create | POST | `/ban-lists` | `banLists.create` | BM_TOKEN, BM_TEST_ORG_ID | Implemented |
| Ban List Accept Invite | POST | `/ban-lists/accept-invite` | `banLists.acceptInvite` | BM_TOKEN, BM_TEST_BAN_LIST_INVITE_ID | Implemented |
| Ban List List | GET | `/ban-lists` | `banLists.list` | BM_TOKEN | Implemented |
| Ban List Organization List | GET | `/ban-lists/{banListId}/relationships/organizations` | `banLists.listOrganizations` | BM_TOKEN, BM_TEST_BAN_LIST_ID | Implemented |
| Ban List Read Organization's Subscription | GET | `/ban-lists/{banListId}/relationships/organizations/{organizationId}` | `banLists.readOrganizationSubscription` | BM_TOKEN, BM_TEST_BAN_LIST_ID, BM_TEST_ORG_ID | Implemented |
| Ban List Read | GET | `/ban-lists/{banListId}` | `banLists.read` | BM_TOKEN, BM_TEST_BAN_LIST_ID | Implemented |
| Ban List Update | PATCH | `/ban-lists/{banListId}/relationships/organizations/{organizationId}` | `banLists.updateSubscription` | BM_TOKEN, BM_TEST_BAN_LIST_ID, BM_TEST_ORG_ID | Implemented |
| Ban List Unsubscribe | DELETE | `/ban-lists/{banListId}/relationships/organizations/{organizationId}` | `banLists.unsubscribe` | BM_TOKEN, BM_TEST_BAN_LIST_ID, BM_TEST_ORG_ID | Implemented |
| Ban List Invite Create | POST | `/ban-lists/{banListId}/relationships/invites` | `banListInvites.create` | BM_TOKEN, BM_TEST_BAN_LIST_ID | Implemented |
| Ban List Invite Read | GET | `/ban-list-invites/{banListInviteId}` | `banListInvites.read` | BM_TOKEN, BM_TEST_BAN_LIST_INVITE_ID | Implemented |
| Ban List Invite List | GET | `/ban-lists/{banListId}/relationships/invites` | `banListInvites.list` | BM_TOKEN, BM_TEST_BAN_LIST_ID | Implemented |
| Ban List Invite Delete | DELETE | `/ban-lists/{banListId}/relationships/invites/{banListInviteId}` | `banListInvites.delete` | BM_TOKEN, BM_TEST_BAN_LIST_ID, BM_TEST_BAN_LIST_INVITE_ID | Implemented |
| Native Ban List | GET | `/bans-native` | `nativeBans.list` | BM_TOKEN | Implemented |
| Native Ban Force Update | POST | `/bans-native/{banNativeId}/force-update` | `nativeBans.forceUpdate` | BM_TOKEN, BM_TEST_NATIVE_BAN_ID | Implemented |
| Commands Activity List | GET | `/organizations/{organizationId}/relationships/command-stats` | `commandsActivity.list` | BM_TOKEN, BM_TEST_ORG_ID | Implemented |
| Coplay List | GET | `/players/{playerId}/relationships/coplay` | `coplay.list` | BM_TOKEN, BM_TEST_PLAYER_ID | Implemented |
| Data Point List | GET | `/metrics` | `dataPoints.list` | BM_TOKEN | Implemented |
| Flag Player Create | POST | `/players/{playerId}/relationships/flags` | `playerFlags.assignToPlayer` | BM_TOKEN, BM_TEST_PLAYER_ID, BM_TEST_PLAYER_FLAG_ID | Implemented |
| Flag Player Flags | GET | `/players/{playerId}/relationships/flags` | `playerFlags.listForPlayer` | BM_TOKEN, BM_TEST_PLAYER_ID | Implemented |
| Flag Player Delete | DELETE | `/players/{playerId}/relationships/flags/{playerFlagId}` | `playerFlags.removeFromPlayer` | BM_TOKEN, BM_TEST_PLAYER_ID, BM_TEST_PLAYER_FLAG_ID | Implemented |
| Player Flag Create | POST | `/player-flags` | `playerFlags.create` | BM_TOKEN, BM_TEST_ORG_ID | Implemented |
| Player Flag List | GET | `/player-flags` | `playerFlags.list` | BM_TOKEN | Implemented |
| Player Flag Info | GET | `/player-flags/{playerFlagId}` | `playerFlags.info` | BM_TOKEN, BM_TEST_PLAYER_FLAG_ID | Implemented |
| Player Flag Update | PATCH | `/player-flags/{playerFlagId}` | `playerFlags.update` | BM_TOKEN, BM_TEST_PLAYER_FLAG_ID | Implemented |
| Player Flag Delete | DELETE | `/player-flags/{playerFlagId}` | `playerFlags.delete` | BM_TOKEN, BM_TEST_PLAYER_FLAG_ID | Implemented |
| Game List | GET | `/games` | `games.list` | none | Implemented |
| Game Info | GET | `/games/{gameId}` | `games.info` | none | Implemented |
| Game Features List | GET | `/game-features` | `gameFeatures.list` | none | Implemented |
| Game Feature Options List | GET | `/game-features/{gameFeatureId}/relationships/options` | `gameFeatures.options` | none | Implemented |
| Leaderboard List | GET | `/servers/{serverId}/relationships/leaderboards/time` | `servers.leaderboard` | BM_TOKEN, BM_TEST_SERVER_ID | Implemented |
| Organization Player Stats | GET | `/organizations/{organizationId}/stats/players` | `organizations.playerStats` | BM_TOKEN, BM_TEST_ORG_ID | Implemented |
| Organization Friend List | GET | `/organizations/{organizationId}/relationships/friends` | `organizationFriends.list` | BM_TOKEN, BM_TEST_ORG_ID | Implemented |
| Organization Friend Organization Friend | GET | `/organizations/{organizationId}/relationships/friends/{friendOrganizationId}` | `organizationFriends.get` | BM_TOKEN, BM_TEST_ORG_ID, BM_TEST_FRIEND_ORG_ID | Implemented |
| Organization Friend Create | POST | `/organizations/{organizationId}/relationships/friends` | `organizationFriends.create` | BM_TOKEN, BM_TEST_ORG_ID, BM_TEST_FRIEND_ORG_ID | Implemented |
| Organization Friend Update Settings | PATCH | `/organizations/{organizationId}/relationships/friends/{friendOrganizationId}` | `organizationFriends.updateSettings` | BM_TOKEN, BM_TEST_ORG_ID, BM_TEST_FRIEND_ORG_ID | Implemented |
| Organization Friend Bulk update Settings | PATCH | `/organizations/{organizationId}/relationships/friends/{friendOrganizationId}` | `organizationFriends.bulkUpdateSettings` | BM_TOKEN, BM_TEST_ORG_ID | Implemented |
| Organization Friend Delete | DELETE | `/organizations/{organizationId}/relationships/friends/{friendOrganizationId}` | `organizationFriends.delete` | BM_TOKEN, BM_TEST_ORG_ID, BM_TEST_FRIEND_ORG_ID | Implemented |
| Organization Friend Bulk Delete | DELETE | `/organizations/{organizationId}/relationships/friends` | `organizationFriends.bulkDelete` | BM_TOKEN, BM_TEST_ORG_ID | Implemented |
| Player List | GET | `/players` | `players.list` | BM_TOKEN | Implemented |
| Player Info | GET | `/players/{playerId}` | `players.info` | BM_TOKEN, BM_TEST_PLAYER_ID | Implemented |
| Player Match Identifiers | POST | `/players/match` | `players.matchIdentifiers` | BM_TOKEN, BM_TEST_IDENTIFIER_TYPE, BM_TEST_IDENTIFIER | Implemented |
| Player Quick Match Identifiers | POST | `/players/quick-match` | `players.quickMatchIdentifiers` | BM_TOKEN, BM_TEST_IDENTIFIER_TYPE, BM_TEST_IDENTIFIER | Implemented |
| Player Server Information | GET | `/players/{playerId}/servers/{serverId}` | `players.serverInformation` | BM_TOKEN, BM_TEST_PLAYER_ID, BM_TEST_SERVER_ID | Implemented |
| Player Session History | GET | `/players/{playerId}/relationships/sessions` | `players.sessionHistory` | BM_TOKEN, BM_TEST_PLAYER_ID | Implemented |
| Player Time Played History | GET | `/players/{playerId}/time-played-history/{serverId}` | `players.timePlayedHistory` | BM_TOKEN, BM_TEST_PLAYER_ID, BM_TEST_SERVER_ID | Implemented |
| Related Player Identifier Info | GET | `/players/{playerId}/relationships/related-identifiers` | `players.relatedIdentifiers` | BM_TOKEN, BM_TEST_PLAYER_ID | Implemented |
| Player Match Identifiers | POST | `/players/match` | `playerIdentifiers.match` | BM_TOKEN, BM_TEST_IDENTIFIER_TYPE, BM_TEST_IDENTIFIER | Implemented |
| Player Quick Match Identifiers | POST | `/players/quick-match` | `playerIdentifiers.quickMatch` | BM_TOKEN, BM_TEST_IDENTIFIER_TYPE, BM_TEST_IDENTIFIER | Implemented |
| Related Player Identifier Info | GET | `/players/{playerId}/relationships/related-identifiers` | `playerIdentifiers.related` | BM_TOKEN, BM_TEST_PLAYER_ID | Implemented |
| Player Note Create | POST | `/players/{playerId}/relationships/notes` | `playerNotes.create` | BM_TOKEN, BM_TEST_PLAYER_ID | Implemented |
| Player Note Delete | DELETE | `/players/{playerId}/relationships/notes/{playerNoteId}` | `playerNotes.delete` | BM_TOKEN, BM_TEST_PLAYER_ID, BM_TEST_PLAYER_NOTE_ID | Implemented |
| Player Note Info | GET | `/players/{playerId}/relationships/notes/{playerNoteId}` | `playerNotes.info` | BM_TOKEN, BM_TEST_PLAYER_ID, BM_TEST_PLAYER_NOTE_ID | Implemented |
| Player Note List | GET | `/players/{playerId}/relationships/notes` | `playerNotes.list` | BM_TOKEN, BM_TEST_PLAYER_ID | Implemented |
| Player Note Update | PATCH | `/players/{playerId}/relationships/notes/{playerNoteId}` | `playerNotes.update` | BM_TOKEN, BM_TEST_PLAYER_ID, BM_TEST_PLAYER_NOTE_ID | Implemented |
| Player Query Result Run Related Player Query | POST | `/players/{playerId}/relationships/player-query` | `playerQueryResults.runRelatedPlayerQuery` | BM_TOKEN, BM_TEST_PLAYER_ID | Implemented |
| Player Query Result Run Saved Related Player Query | GET | `/players/{playerId}/relationships/player-query/{playerQueryId}` | `playerQueryResults.runSavedRelatedPlayerQuery` | BM_TOKEN, BM_TEST_PLAYER_ID, BM_TEST_PLAYER_QUERY_ID | Implemented |
| Related Player Query Create | POST | `/player-queries` | `relatedPlayerQueries.create` | BM_TOKEN, BM_TEST_ORG_ID | Implemented |
| Related Player Query Delete | DELETE | `/player-queries/{playerQueryId}` | `relatedPlayerQueries.delete` | BM_TOKEN, BM_TEST_PLAYER_QUERY_ID | Implemented |
| Related Player Query Get | GET | `/player-queries/{playerQueryId}` | `relatedPlayerQueries.get` | BM_TOKEN, BM_TEST_PLAYER_QUERY_ID | Implemented |
| Related Player Query List | GET | `/player-queries` | `relatedPlayerQueries.list` | BM_TOKEN | Implemented |
| Related Player Query Update | PATCH | `/player-queries/{playerQueryId}` | `relatedPlayerQueries.update` | BM_TOKEN, BM_TEST_PLAYER_QUERY_ID | Implemented |
| Reserved Slot Create | POST | `/reserved-slots` | `reservedSlots.create` | BM_TOKEN, BM_TEST_SERVER_ID, BM_TEST_IDENTIFIER | Implemented |
| Reserved Slot Delete | DELETE | `/reserved-slots/{reservedSlotId}` | `reservedSlots.delete` | BM_TOKEN, BM_TEST_RESERVED_SLOT_ID | Implemented |
| Reserved Slot Info | GET | `/reserved-slots/{reservedSlotId}` | `reservedSlots.info` | BM_TOKEN, BM_TEST_RESERVED_SLOT_ID | Implemented |
| Reserved Slot List | GET | `/reserved-slots` | `reservedSlots.list` | BM_TOKEN | Implemented |
| Reserved Slot Update | PATCH | `/reserved-slots/{reservedSlotId}` | `reservedSlots.update` | BM_TOKEN, BM_TEST_RESERVED_SLOT_ID | Implemented |
| Server Create | POST | `/servers` | `servers.create` | BM_TOKEN | Implemented |
| Server Delete RCON | DELETE | `/servers/{serverId}/rcon` | `servers.deleteRcon` | BM_TOKEN, BM_TEST_RCON_SERVER_ID | Implemented |
| Server Downtime History | GET | `/servers/{serverId}/relationships/downtime` | `servers.downtimeHistory` | BM_TOKEN, BM_TEST_SERVER_ID | Implemented |
| Server Enable RCON | POST | `/servers/{serverId}/rcon` | `servers.enableRcon` | BM_TOKEN, BM_TEST_RCON_SERVER_ID | Implemented |
| Server First Time History | GET | `/servers/{serverId}/first-time-history` | `servers.firstTimeHistory` | BM_TOKEN, BM_TEST_SERVER_ID | Implemented |
| Server Force Update | POST | `/servers/{serverId}/force-update` | `servers.forceUpdate` | BM_TOKEN, BM_TEST_RCON_SERVER_ID | Implemented |
| Server Group Rank History | GET | `/servers/{serverId}/group-rank-history` | `servers.groupRankHistory` | BM_TOKEN, BM_TEST_SERVER_ID | Implemented |
| Server Info | GET | `/servers/{serverId}` | `servers.info` | BM_TOKEN, BM_TEST_SERVER_ID | Implemented |
| Server List | GET | `/servers` | `servers.list` | none | Implemented |
| Server Outage History | GET | `/servers/{serverId}/relationships/outages` | `servers.outageHistory` | BM_TOKEN, BM_TEST_SERVER_ID | Implemented |
| Server Player Count History | GET | `/servers/{serverId}/player-count-history` | `servers.playerCountHistory` | BM_TOKEN, BM_TEST_SERVER_ID | Implemented |
| Server Rank History | GET | `/servers/{serverId}/rank-history` | `servers.rankHistory` | BM_TOKEN, BM_TEST_SERVER_ID | Implemented |
| Server RCON Connect | DELETE | `/servers/{serverId}/rcon/connect` | `servers.rconConnect` | BM_TOKEN, BM_TEST_RCON_SERVER_ID | Implemented |
| Server RCON Disconnect | DELETE | `/servers/{serverId}/rcon/disconnect` | `servers.rconDisconnect` | BM_TOKEN, BM_TEST_RCON_SERVER_ID | Implemented |
| Server Session History | GET | `/servers/{serverId}/relationships/sessions` | `servers.sessionHistory` | BM_TOKEN, BM_TEST_SERVER_ID | Implemented |
| Server Time Played History | GET | `/servers/{serverId}/time-played-history` | `servers.timePlayedHistory` | BM_TOKEN, BM_TEST_SERVER_ID | Implemented |
| Server Unique Player History | GET | `/servers/{serverId}/unique-player-history` | `servers.uniquePlayerHistory` | BM_TOKEN, BM_TEST_SERVER_ID | Implemented |
| Server Update | PATCH | `/servers/{serverId}` | `servers.update` | BM_TOKEN, BM_TEST_SERVER_ID | Implemented |
| Server Group Rank History | GET | `/servers/{serverId}/group-rank-history` | `serverGroups.rankHistory` | BM_TOKEN, BM_TEST_SERVER_ID | Implemented |
| Organization Player Stats | GET | `/organizations/{organizationId}/stats/players` | `stats.organizationPlayers` | BM_TOKEN, BM_TEST_ORG_ID | Implemented |
| Commands Activity List | GET | `/organizations/{organizationId}/relationships/command-stats` | `stats.commandActivity` | BM_TOKEN, BM_TEST_ORG_ID | Implemented |
| Session Sessions | GET | `/sessions` | `sessions.list` | BM_TOKEN | Implemented |
| Session Session Details | GET | `/sessions` | `sessions.details` | BM_TOKEN, BM_TEST_SESSION_ID | Implemented |
| Session Sessions CoPlay | GET | `/sessions/{sessionId}/relationships/coplay` | `sessions.coplay` | BM_TOKEN, BM_TEST_SESSION_ID | Implemented |

## Request-only Namespaces

`files` and `users` are exposed with the generic namespace `request(method, path, options)` helper because the reference wrapper does not define dedicated endpoint methods for them.
