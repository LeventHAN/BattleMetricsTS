import type { HttpMethod } from "./types";

export interface EndpointDefinition {
  readonly body: boolean;
  readonly docs: string;
  readonly httpMethod: HttpMethod;
  readonly key: string;
  readonly methodName: string;
  readonly mutation: boolean;
  readonly namespace: string;
  readonly params: readonly string[];
  readonly path: string;
  readonly secrets: string;
}

export const ENDPOINTS = [
  { key: "bans.create", namespace: "bans", methodName: "create", httpMethod: "POST", path: "/bans", params: [], body: true, mutation: true, docs: "Ban Create", secrets: "BM_TOKEN, BM_TEST_ORG_ID or BM_TEST_SERVER_ID" },
  { key: "bans.import", namespace: "bans", methodName: "import", httpMethod: "POST", path: "/bans/import", params: [], body: true, mutation: true, docs: "Ban Import", secrets: "BM_TOKEN, BM_TEST_BAN_LIST_ID" },
  { key: "bans.export", namespace: "bans", methodName: "export", httpMethod: "GET", path: "/bans/export", params: [], body: false, mutation: false, docs: "Ban Export", secrets: "BM_TOKEN, BM_TEST_BAN_LIST_ID" },
  { key: "bans.delete", namespace: "bans", methodName: "delete", httpMethod: "DELETE", path: "/bans/{banId}", params: ["banId"], body: false, mutation: true, docs: "Ban Delete", secrets: "BM_TOKEN, BM_TEST_MUTATION_BAN_ID" },
  { key: "bans.info", namespace: "bans", methodName: "info", httpMethod: "GET", path: "/bans/{banId}", params: ["banId"], body: false, mutation: false, docs: "Ban Info", secrets: "BM_TOKEN, BM_TEST_BAN_ID" },
  { key: "bans.list", namespace: "bans", methodName: "list", httpMethod: "GET", path: "/bans", params: [], body: false, mutation: false, docs: "Ban List", secrets: "BM_TOKEN" },
  { key: "bans.update", namespace: "bans", methodName: "update", httpMethod: "PATCH", path: "/bans/{banId}", params: ["banId"], body: true, mutation: true, docs: "Ban Update", secrets: "BM_TOKEN, BM_TEST_MUTATION_BAN_ID" },
  { key: "banListExemptions.create", namespace: "banListExemptions", methodName: "create", httpMethod: "POST", path: "/bans/{banId}/relationships/exemptions", params: ["banId"], body: true, mutation: true, docs: "Ban List Exemption Create", secrets: "BM_TOKEN, BM_TEST_MUTATION_BAN_ID" },
  { key: "banListExemptions.read", namespace: "banListExemptions", methodName: "read", httpMethod: "GET", path: "/bans/{banId}/relationships/exemptions/{banExemptionId}", params: ["banId", "banExemptionId"], body: false, mutation: false, docs: "Ban List Exemption Read", secrets: "BM_TOKEN, BM_TEST_BAN_ID, BM_TEST_BAN_EXEMPTION_ID" },
  { key: "banListExemptions.list", namespace: "banListExemptions", methodName: "list", httpMethod: "GET", path: "/bans/{banId}/relationships/exemptions", params: ["banId"], body: false, mutation: false, docs: "Ban List Exemption List Exemptions", secrets: "BM_TOKEN, BM_TEST_BAN_ID" },
  { key: "banListExemptions.update", namespace: "banListExemptions", methodName: "update", httpMethod: "PATCH", path: "/bans/{banId}/relationships/exemptions", params: ["banId"], body: true, mutation: true, docs: "Ban List Exemption Update", secrets: "BM_TOKEN, BM_TEST_MUTATION_BAN_ID" },
  { key: "banListExemptions.delete", namespace: "banListExemptions", methodName: "delete", httpMethod: "DELETE", path: "/bans/{banId}/relationships/exemptions", params: ["banId"], body: true, mutation: true, docs: "Ban List Exemption Delete", secrets: "BM_TOKEN, BM_TEST_MUTATION_BAN_ID" },
  { key: "banLists.create", namespace: "banLists", methodName: "create", httpMethod: "POST", path: "/ban-lists", params: [], body: true, mutation: true, docs: "Ban List Create", secrets: "BM_TOKEN, BM_TEST_ORG_ID" },
  { key: "banLists.acceptInvite", namespace: "banLists", methodName: "acceptInvite", httpMethod: "POST", path: "/ban-lists/accept-invite", params: [], body: true, mutation: true, docs: "Ban List Accept Invite", secrets: "BM_TOKEN, BM_TEST_BAN_LIST_INVITE_ID" },
  { key: "banLists.list", namespace: "banLists", methodName: "list", httpMethod: "GET", path: "/ban-lists", params: [], body: false, mutation: false, docs: "Ban List List", secrets: "BM_TOKEN" },
  { key: "banLists.listOrganizations", namespace: "banLists", methodName: "listOrganizations", httpMethod: "GET", path: "/ban-lists/{banListId}/relationships/organizations", params: ["banListId"], body: false, mutation: false, docs: "Ban List Organization List", secrets: "BM_TOKEN, BM_TEST_BAN_LIST_ID" },
  { key: "banLists.readOrganizationSubscription", namespace: "banLists", methodName: "readOrganizationSubscription", httpMethod: "GET", path: "/ban-lists/{banListId}/relationships/organizations/{organizationId}", params: ["banListId", "organizationId"], body: false, mutation: false, docs: "Ban List Read Organization's Subscription", secrets: "BM_TOKEN, BM_TEST_BAN_LIST_ID, BM_TEST_ORG_ID" },
  { key: "banLists.read", namespace: "banLists", methodName: "read", httpMethod: "GET", path: "/ban-lists/{banListId}", params: ["banListId"], body: false, mutation: false, docs: "Ban List Read", secrets: "BM_TOKEN, BM_TEST_BAN_LIST_ID" },
  { key: "banLists.updateSubscription", namespace: "banLists", methodName: "updateSubscription", httpMethod: "PATCH", path: "/ban-lists/{banListId}/relationships/organizations/{organizationId}", params: ["banListId", "organizationId"], body: true, mutation: true, docs: "Ban List Update", secrets: "BM_TOKEN, BM_TEST_BAN_LIST_ID, BM_TEST_ORG_ID" },
  { key: "banLists.unsubscribe", namespace: "banLists", methodName: "unsubscribe", httpMethod: "DELETE", path: "/ban-lists/{banListId}/relationships/organizations/{organizationId}", params: ["banListId", "organizationId"], body: false, mutation: true, docs: "Ban List Unsubscribe", secrets: "BM_TOKEN, BM_TEST_BAN_LIST_ID, BM_TEST_ORG_ID" },
  { key: "banListInvites.create", namespace: "banListInvites", methodName: "create", httpMethod: "POST", path: "/ban-lists/{banListId}/relationships/invites", params: ["banListId"], body: true, mutation: true, docs: "Ban List Invite Create", secrets: "BM_TOKEN, BM_TEST_BAN_LIST_ID" },
  { key: "banListInvites.read", namespace: "banListInvites", methodName: "read", httpMethod: "GET", path: "/ban-list-invites/{banListInviteId}", params: ["banListInviteId"], body: false, mutation: false, docs: "Ban List Invite Read", secrets: "BM_TOKEN, BM_TEST_BAN_LIST_INVITE_ID" },
  { key: "banListInvites.list", namespace: "banListInvites", methodName: "list", httpMethod: "GET", path: "/ban-lists/{banListId}/relationships/invites", params: ["banListId"], body: false, mutation: false, docs: "Ban List Invite List", secrets: "BM_TOKEN, BM_TEST_BAN_LIST_ID" },
  { key: "banListInvites.delete", namespace: "banListInvites", methodName: "delete", httpMethod: "DELETE", path: "/ban-lists/{banListId}/relationships/invites/{banListInviteId}", params: ["banListId", "banListInviteId"], body: false, mutation: true, docs: "Ban List Invite Delete", secrets: "BM_TOKEN, BM_TEST_BAN_LIST_ID, BM_TEST_BAN_LIST_INVITE_ID" },
  { key: "nativeBans.list", namespace: "nativeBans", methodName: "list", httpMethod: "GET", path: "/bans-native", params: [], body: false, mutation: false, docs: "Native Ban List", secrets: "BM_TOKEN" },
  { key: "nativeBans.forceUpdate", namespace: "nativeBans", methodName: "forceUpdate", httpMethod: "POST", path: "/bans-native/{banNativeId}/force-update", params: ["banNativeId"], body: true, mutation: true, docs: "Native Ban Force Update", secrets: "BM_TOKEN, BM_TEST_NATIVE_BAN_ID" },
  { key: "commandsActivity.list", namespace: "commandsActivity", methodName: "list", httpMethod: "GET", path: "/organizations/{organizationId}/relationships/command-stats", params: ["organizationId"], body: false, mutation: false, docs: "Commands Activity List", secrets: "BM_TOKEN, BM_TEST_ORG_ID" },
  { key: "coplay.list", namespace: "coplay", methodName: "list", httpMethod: "GET", path: "/players/{playerId}/relationships/coplay", params: ["playerId"], body: false, mutation: false, docs: "Coplay List", secrets: "BM_TOKEN, BM_TEST_PLAYER_ID" },
  { key: "dataPoints.list", namespace: "dataPoints", methodName: "list", httpMethod: "GET", path: "/metrics", params: [], body: false, mutation: false, docs: "Data Point List", secrets: "BM_TOKEN" },
  { key: "playerFlags.assignToPlayer", namespace: "playerFlags", methodName: "assignToPlayer", httpMethod: "POST", path: "/players/{playerId}/relationships/flags", params: ["playerId"], body: true, mutation: true, docs: "Flag Player Create", secrets: "BM_TOKEN, BM_TEST_PLAYER_ID, BM_TEST_PLAYER_FLAG_ID" },
  { key: "playerFlags.listForPlayer", namespace: "playerFlags", methodName: "listForPlayer", httpMethod: "GET", path: "/players/{playerId}/relationships/flags", params: ["playerId"], body: false, mutation: false, docs: "Flag Player Flags", secrets: "BM_TOKEN, BM_TEST_PLAYER_ID" },
  { key: "playerFlags.removeFromPlayer", namespace: "playerFlags", methodName: "removeFromPlayer", httpMethod: "DELETE", path: "/players/{playerId}/relationships/flags/{playerFlagId}", params: ["playerId", "playerFlagId"], body: false, mutation: true, docs: "Flag Player Delete", secrets: "BM_TOKEN, BM_TEST_PLAYER_ID, BM_TEST_PLAYER_FLAG_ID" },
  { key: "playerFlags.create", namespace: "playerFlags", methodName: "create", httpMethod: "POST", path: "/player-flags", params: [], body: true, mutation: true, docs: "Player Flag Create", secrets: "BM_TOKEN, BM_TEST_ORG_ID" },
  { key: "playerFlags.list", namespace: "playerFlags", methodName: "list", httpMethod: "GET", path: "/player-flags", params: [], body: false, mutation: false, docs: "Player Flag List", secrets: "BM_TOKEN" },
  { key: "playerFlags.info", namespace: "playerFlags", methodName: "info", httpMethod: "GET", path: "/player-flags/{playerFlagId}", params: ["playerFlagId"], body: false, mutation: false, docs: "Player Flag Info", secrets: "BM_TOKEN, BM_TEST_PLAYER_FLAG_ID" },
  { key: "playerFlags.update", namespace: "playerFlags", methodName: "update", httpMethod: "PATCH", path: "/player-flags/{playerFlagId}", params: ["playerFlagId"], body: true, mutation: true, docs: "Player Flag Update", secrets: "BM_TOKEN, BM_TEST_PLAYER_FLAG_ID" },
  { key: "playerFlags.delete", namespace: "playerFlags", methodName: "delete", httpMethod: "DELETE", path: "/player-flags/{playerFlagId}", params: ["playerFlagId"], body: false, mutation: true, docs: "Player Flag Delete", secrets: "BM_TOKEN, BM_TEST_PLAYER_FLAG_ID" },
  { key: "games.list", namespace: "games", methodName: "list", httpMethod: "GET", path: "/games", params: [], body: false, mutation: false, docs: "Game List", secrets: "none" },
  { key: "games.info", namespace: "games", methodName: "info", httpMethod: "GET", path: "/games/{gameId}", params: ["gameId"], body: false, mutation: false, docs: "Game Info", secrets: "none" },
  { key: "gameFeatures.list", namespace: "gameFeatures", methodName: "list", httpMethod: "GET", path: "/game-features", params: [], body: false, mutation: false, docs: "Game Features List", secrets: "none" },
  { key: "gameFeatures.options", namespace: "gameFeatures", methodName: "options", httpMethod: "GET", path: "/game-features/{gameFeatureId}/relationships/options", params: ["gameFeatureId"], body: false, mutation: false, docs: "Game Feature Options List", secrets: "none" },
  { key: "servers.leaderboard", namespace: "servers", methodName: "leaderboard", httpMethod: "GET", path: "/servers/{serverId}/relationships/leaderboards/time", params: ["serverId"], body: false, mutation: false, docs: "Leaderboard List", secrets: "BM_TOKEN, BM_TEST_SERVER_ID" },
  { key: "organizations.playerStats", namespace: "organizations", methodName: "playerStats", httpMethod: "GET", path: "/organizations/{organizationId}/stats/players", params: ["organizationId"], body: false, mutation: false, docs: "Organization Player Stats", secrets: "BM_TOKEN, BM_TEST_ORG_ID" },
  { key: "organizationFriends.list", namespace: "organizationFriends", methodName: "list", httpMethod: "GET", path: "/organizations/{organizationId}/relationships/friends", params: ["organizationId"], body: false, mutation: false, docs: "Organization Friend List", secrets: "BM_TOKEN, BM_TEST_ORG_ID" },
  { key: "organizationFriends.get", namespace: "organizationFriends", methodName: "get", httpMethod: "GET", path: "/organizations/{organizationId}/relationships/friends/{friendOrganizationId}", params: ["organizationId", "friendOrganizationId"], body: false, mutation: false, docs: "Organization Friend Organization Friend", secrets: "BM_TOKEN, BM_TEST_ORG_ID, BM_TEST_FRIEND_ORG_ID" },
  { key: "organizationFriends.create", namespace: "organizationFriends", methodName: "create", httpMethod: "POST", path: "/organizations/{organizationId}/relationships/friends", params: ["organizationId"], body: true, mutation: true, docs: "Organization Friend Create", secrets: "BM_TOKEN, BM_TEST_ORG_ID, BM_TEST_FRIEND_ORG_ID" },
  { key: "organizationFriends.updateSettings", namespace: "organizationFriends", methodName: "updateSettings", httpMethod: "PATCH", path: "/organizations/{organizationId}/relationships/friends/{friendOrganizationId}", params: ["organizationId", "friendOrganizationId"], body: true, mutation: true, docs: "Organization Friend Update Settings", secrets: "BM_TOKEN, BM_TEST_ORG_ID, BM_TEST_FRIEND_ORG_ID" },
  { key: "organizationFriends.bulkUpdateSettings", namespace: "organizationFriends", methodName: "bulkUpdateSettings", httpMethod: "PATCH", path: "/organizations/{organizationId}/relationships/friends/{friendOrganizationId}", params: ["organizationId", "friendOrganizationId"], body: true, mutation: true, docs: "Organization Friend Bulk update Settings", secrets: "BM_TOKEN, BM_TEST_ORG_ID" },
  { key: "organizationFriends.delete", namespace: "organizationFriends", methodName: "delete", httpMethod: "DELETE", path: "/organizations/{organizationId}/relationships/friends/{friendOrganizationId}", params: ["organizationId", "friendOrganizationId"], body: false, mutation: true, docs: "Organization Friend Delete", secrets: "BM_TOKEN, BM_TEST_ORG_ID, BM_TEST_FRIEND_ORG_ID" },
  { key: "organizationFriends.bulkDelete", namespace: "organizationFriends", methodName: "bulkDelete", httpMethod: "DELETE", path: "/organizations/{organizationId}/relationships/friends", params: ["organizationId"], body: true, mutation: true, docs: "Organization Friend Bulk Delete", secrets: "BM_TOKEN, BM_TEST_ORG_ID" },
  { key: "players.list", namespace: "players", methodName: "list", httpMethod: "GET", path: "/players", params: [], body: false, mutation: false, docs: "Player List", secrets: "BM_TOKEN" },
  { key: "players.info", namespace: "players", methodName: "info", httpMethod: "GET", path: "/players/{playerId}", params: ["playerId"], body: false, mutation: false, docs: "Player Info", secrets: "BM_TOKEN, BM_TEST_PLAYER_ID" },
  { key: "players.matchIdentifiers", namespace: "players", methodName: "matchIdentifiers", httpMethod: "POST", path: "/players/match", params: [], body: true, mutation: false, docs: "Player Match Identifiers", secrets: "BM_TOKEN, BM_TEST_IDENTIFIER_TYPE, BM_TEST_IDENTIFIER" },
  { key: "players.quickMatchIdentifiers", namespace: "players", methodName: "quickMatchIdentifiers", httpMethod: "POST", path: "/players/quick-match", params: [], body: true, mutation: false, docs: "Player Quick Match Identifiers", secrets: "BM_TOKEN, BM_TEST_IDENTIFIER_TYPE, BM_TEST_IDENTIFIER" },
  { key: "players.serverInformation", namespace: "players", methodName: "serverInformation", httpMethod: "GET", path: "/players/{playerId}/servers/{serverId}", params: ["playerId", "serverId"], body: false, mutation: false, docs: "Player Server Information", secrets: "BM_TOKEN, BM_TEST_PLAYER_ID, BM_TEST_SERVER_ID" },
  { key: "players.sessionHistory", namespace: "players", methodName: "sessionHistory", httpMethod: "GET", path: "/players/{playerId}/relationships/sessions", params: ["playerId"], body: false, mutation: false, docs: "Player Session History", secrets: "BM_TOKEN, BM_TEST_PLAYER_ID" },
  { key: "players.timePlayedHistory", namespace: "players", methodName: "timePlayedHistory", httpMethod: "GET", path: "/players/{playerId}/time-played-history/{serverId}", params: ["playerId", "serverId"], body: false, mutation: false, docs: "Player Time Played History", secrets: "BM_TOKEN, BM_TEST_PLAYER_ID, BM_TEST_SERVER_ID" },
  { key: "players.relatedIdentifiers", namespace: "players", methodName: "relatedIdentifiers", httpMethod: "GET", path: "/players/{playerId}/relationships/related-identifiers", params: ["playerId"], body: false, mutation: false, docs: "Related Player Identifier Info", secrets: "BM_TOKEN, BM_TEST_PLAYER_ID" },
  { key: "playerIdentifiers.match", namespace: "playerIdentifiers", methodName: "match", httpMethod: "POST", path: "/players/match", params: [], body: true, mutation: false, docs: "Player Match Identifiers", secrets: "BM_TOKEN, BM_TEST_IDENTIFIER_TYPE, BM_TEST_IDENTIFIER" },
  { key: "playerIdentifiers.quickMatch", namespace: "playerIdentifiers", methodName: "quickMatch", httpMethod: "POST", path: "/players/quick-match", params: [], body: true, mutation: false, docs: "Player Quick Match Identifiers", secrets: "BM_TOKEN, BM_TEST_IDENTIFIER_TYPE, BM_TEST_IDENTIFIER" },
  { key: "playerIdentifiers.related", namespace: "playerIdentifiers", methodName: "related", httpMethod: "GET", path: "/players/{playerId}/relationships/related-identifiers", params: ["playerId"], body: false, mutation: false, docs: "Related Player Identifier Info", secrets: "BM_TOKEN, BM_TEST_PLAYER_ID" },
  { key: "playerNotes.create", namespace: "playerNotes", methodName: "create", httpMethod: "POST", path: "/players/{playerId}/relationships/notes", params: ["playerId"], body: true, mutation: true, docs: "Player Note Create", secrets: "BM_TOKEN, BM_TEST_PLAYER_ID" },
  { key: "playerNotes.delete", namespace: "playerNotes", methodName: "delete", httpMethod: "DELETE", path: "/players/{playerId}/relationships/notes/{playerNoteId}", params: ["playerId", "playerNoteId"], body: false, mutation: true, docs: "Player Note Delete", secrets: "BM_TOKEN, BM_TEST_PLAYER_ID, BM_TEST_PLAYER_NOTE_ID" },
  { key: "playerNotes.info", namespace: "playerNotes", methodName: "info", httpMethod: "GET", path: "/players/{playerId}/relationships/notes/{playerNoteId}", params: ["playerId", "playerNoteId"], body: false, mutation: false, docs: "Player Note Info", secrets: "BM_TOKEN, BM_TEST_PLAYER_ID, BM_TEST_PLAYER_NOTE_ID" },
  { key: "playerNotes.list", namespace: "playerNotes", methodName: "list", httpMethod: "GET", path: "/players/{playerId}/relationships/notes", params: ["playerId"], body: false, mutation: false, docs: "Player Note List", secrets: "BM_TOKEN, BM_TEST_PLAYER_ID" },
  { key: "playerNotes.update", namespace: "playerNotes", methodName: "update", httpMethod: "PATCH", path: "/players/{playerId}/relationships/notes/{playerNoteId}", params: ["playerId", "playerNoteId"], body: true, mutation: true, docs: "Player Note Update", secrets: "BM_TOKEN, BM_TEST_PLAYER_ID, BM_TEST_PLAYER_NOTE_ID" },
  { key: "playerQueryResults.runRelatedPlayerQuery", namespace: "playerQueryResults", methodName: "runRelatedPlayerQuery", httpMethod: "POST", path: "/players/{playerId}/relationships/player-query", params: ["playerId"], body: true, mutation: false, docs: "Player Query Result Run Related Player Query", secrets: "BM_TOKEN, BM_TEST_PLAYER_ID" },
  { key: "playerQueryResults.runSavedRelatedPlayerQuery", namespace: "playerQueryResults", methodName: "runSavedRelatedPlayerQuery", httpMethod: "GET", path: "/players/{playerId}/relationships/player-query/{playerQueryId}", params: ["playerId", "playerQueryId"], body: false, mutation: false, docs: "Player Query Result Run Saved Related Player Query", secrets: "BM_TOKEN, BM_TEST_PLAYER_ID, BM_TEST_PLAYER_QUERY_ID" },
  { key: "relatedPlayerQueries.create", namespace: "relatedPlayerQueries", methodName: "create", httpMethod: "POST", path: "/player-queries", params: [], body: true, mutation: true, docs: "Related Player Query Create", secrets: "BM_TOKEN, BM_TEST_ORG_ID" },
  { key: "relatedPlayerQueries.delete", namespace: "relatedPlayerQueries", methodName: "delete", httpMethod: "DELETE", path: "/player-queries/{playerQueryId}", params: ["playerQueryId"], body: false, mutation: true, docs: "Related Player Query Delete", secrets: "BM_TOKEN, BM_TEST_PLAYER_QUERY_ID" },
  { key: "relatedPlayerQueries.get", namespace: "relatedPlayerQueries", methodName: "get", httpMethod: "GET", path: "/player-queries/{playerQueryId}", params: ["playerQueryId"], body: false, mutation: false, docs: "Related Player Query Get", secrets: "BM_TOKEN, BM_TEST_PLAYER_QUERY_ID" },
  { key: "relatedPlayerQueries.list", namespace: "relatedPlayerQueries", methodName: "list", httpMethod: "GET", path: "/player-queries", params: [], body: false, mutation: false, docs: "Related Player Query List", secrets: "BM_TOKEN" },
  { key: "relatedPlayerQueries.update", namespace: "relatedPlayerQueries", methodName: "update", httpMethod: "PATCH", path: "/player-queries/{playerQueryId}", params: ["playerQueryId"], body: true, mutation: true, docs: "Related Player Query Update", secrets: "BM_TOKEN, BM_TEST_PLAYER_QUERY_ID" },
  { key: "reservedSlots.create", namespace: "reservedSlots", methodName: "create", httpMethod: "POST", path: "/reserved-slots", params: [], body: true, mutation: true, docs: "Reserved Slot Create", secrets: "BM_TOKEN, BM_TEST_SERVER_ID, BM_TEST_IDENTIFIER" },
  { key: "reservedSlots.delete", namespace: "reservedSlots", methodName: "delete", httpMethod: "DELETE", path: "/reserved-slots/{reservedSlotId}", params: ["reservedSlotId"], body: false, mutation: true, docs: "Reserved Slot Delete", secrets: "BM_TOKEN, BM_TEST_RESERVED_SLOT_ID" },
  { key: "reservedSlots.info", namespace: "reservedSlots", methodName: "info", httpMethod: "GET", path: "/reserved-slots/{reservedSlotId}", params: ["reservedSlotId"], body: false, mutation: false, docs: "Reserved Slot Info", secrets: "BM_TOKEN, BM_TEST_RESERVED_SLOT_ID" },
  { key: "reservedSlots.list", namespace: "reservedSlots", methodName: "list", httpMethod: "GET", path: "/reserved-slots", params: [], body: false, mutation: false, docs: "Reserved Slot List", secrets: "BM_TOKEN" },
  { key: "reservedSlots.update", namespace: "reservedSlots", methodName: "update", httpMethod: "PATCH", path: "/reserved-slots/{reservedSlotId}", params: ["reservedSlotId"], body: true, mutation: true, docs: "Reserved Slot Update", secrets: "BM_TOKEN, BM_TEST_RESERVED_SLOT_ID" },
  { key: "servers.create", namespace: "servers", methodName: "create", httpMethod: "POST", path: "/servers", params: [], body: true, mutation: true, docs: "Server Create", secrets: "BM_TOKEN" },
  { key: "servers.deleteRcon", namespace: "servers", methodName: "deleteRcon", httpMethod: "DELETE", path: "/servers/{serverId}/rcon", params: ["serverId"], body: false, mutation: true, docs: "Server Delete RCON", secrets: "BM_TOKEN, BM_TEST_RCON_SERVER_ID" },
  { key: "servers.downtimeHistory", namespace: "servers", methodName: "downtimeHistory", httpMethod: "GET", path: "/servers/{serverId}/relationships/downtime", params: ["serverId"], body: false, mutation: false, docs: "Server Downtime History", secrets: "BM_TOKEN, BM_TEST_SERVER_ID" },
  { key: "servers.enableRcon", namespace: "servers", methodName: "enableRcon", httpMethod: "POST", path: "/servers/{serverId}/rcon", params: ["serverId"], body: true, mutation: true, docs: "Server Enable RCON", secrets: "BM_TOKEN, BM_TEST_RCON_SERVER_ID" },
  { key: "servers.firstTimeHistory", namespace: "servers", methodName: "firstTimeHistory", httpMethod: "GET", path: "/servers/{serverId}/first-time-history", params: ["serverId"], body: false, mutation: false, docs: "Server First Time History", secrets: "BM_TOKEN, BM_TEST_SERVER_ID" },
  { key: "servers.forceUpdate", namespace: "servers", methodName: "forceUpdate", httpMethod: "POST", path: "/servers/{serverId}/force-update", params: ["serverId"], body: true, mutation: true, docs: "Server Force Update", secrets: "BM_TOKEN, BM_TEST_RCON_SERVER_ID" },
  { key: "servers.groupRankHistory", namespace: "servers", methodName: "groupRankHistory", httpMethod: "GET", path: "/servers/{serverId}/group-rank-history", params: ["serverId"], body: false, mutation: false, docs: "Server Group Rank History", secrets: "BM_TOKEN, BM_TEST_SERVER_ID" },
  { key: "servers.info", namespace: "servers", methodName: "info", httpMethod: "GET", path: "/servers/{serverId}", params: ["serverId"], body: false, mutation: false, docs: "Server Info", secrets: "BM_TOKEN, BM_TEST_SERVER_ID" },
  { key: "servers.list", namespace: "servers", methodName: "list", httpMethod: "GET", path: "/servers", params: [], body: false, mutation: false, docs: "Server List", secrets: "none" },
  { key: "servers.outageHistory", namespace: "servers", methodName: "outageHistory", httpMethod: "GET", path: "/servers/{serverId}/relationships/outages", params: ["serverId"], body: false, mutation: false, docs: "Server Outage History", secrets: "BM_TOKEN, BM_TEST_SERVER_ID" },
  { key: "servers.playerCountHistory", namespace: "servers", methodName: "playerCountHistory", httpMethod: "GET", path: "/servers/{serverId}/player-count-history", params: ["serverId"], body: false, mutation: false, docs: "Server Player Count History", secrets: "BM_TOKEN, BM_TEST_SERVER_ID" },
  { key: "servers.rankHistory", namespace: "servers", methodName: "rankHistory", httpMethod: "GET", path: "/servers/{serverId}/rank-history", params: ["serverId"], body: false, mutation: false, docs: "Server Rank History", secrets: "BM_TOKEN, BM_TEST_SERVER_ID" },
  { key: "servers.rconConnect", namespace: "servers", methodName: "rconConnect", httpMethod: "DELETE", path: "/servers/{serverId}/rcon/connect", params: ["serverId"], body: false, mutation: true, docs: "Server RCON Connect", secrets: "BM_TOKEN, BM_TEST_RCON_SERVER_ID" },
  { key: "servers.rconDisconnect", namespace: "servers", methodName: "rconDisconnect", httpMethod: "DELETE", path: "/servers/{serverId}/rcon/disconnect", params: ["serverId"], body: false, mutation: true, docs: "Server RCON Disconnect", secrets: "BM_TOKEN, BM_TEST_RCON_SERVER_ID" },
  { key: "servers.sessionHistory", namespace: "servers", methodName: "sessionHistory", httpMethod: "GET", path: "/servers/{serverId}/relationships/sessions", params: ["serverId"], body: false, mutation: false, docs: "Server Session History", secrets: "BM_TOKEN, BM_TEST_SERVER_ID" },
  { key: "servers.timePlayedHistory", namespace: "servers", methodName: "timePlayedHistory", httpMethod: "GET", path: "/servers/{serverId}/time-played-history", params: ["serverId"], body: false, mutation: false, docs: "Server Time Played History", secrets: "BM_TOKEN, BM_TEST_SERVER_ID" },
  { key: "servers.uniquePlayerHistory", namespace: "servers", methodName: "uniquePlayerHistory", httpMethod: "GET", path: "/servers/{serverId}/unique-player-history", params: ["serverId"], body: false, mutation: false, docs: "Server Unique Player History", secrets: "BM_TOKEN, BM_TEST_SERVER_ID" },
  { key: "servers.update", namespace: "servers", methodName: "update", httpMethod: "PATCH", path: "/servers/{serverId}", params: ["serverId"], body: true, mutation: true, docs: "Server Update", secrets: "BM_TOKEN, BM_TEST_SERVER_ID" },
  { key: "serverGroups.rankHistory", namespace: "serverGroups", methodName: "rankHistory", httpMethod: "GET", path: "/servers/{serverId}/group-rank-history", params: ["serverId"], body: false, mutation: false, docs: "Server Group Rank History", secrets: "BM_TOKEN, BM_TEST_SERVER_ID" },
  { key: "stats.organizationPlayers", namespace: "stats", methodName: "organizationPlayers", httpMethod: "GET", path: "/organizations/{organizationId}/stats/players", params: ["organizationId"], body: false, mutation: false, docs: "Organization Player Stats", secrets: "BM_TOKEN, BM_TEST_ORG_ID" },
  { key: "stats.commandActivity", namespace: "stats", methodName: "commandActivity", httpMethod: "GET", path: "/organizations/{organizationId}/relationships/command-stats", params: ["organizationId"], body: false, mutation: false, docs: "Commands Activity List", secrets: "BM_TOKEN, BM_TEST_ORG_ID" },
  { key: "sessions.list", namespace: "sessions", methodName: "list", httpMethod: "GET", path: "/sessions", params: [], body: false, mutation: false, docs: "Session Sessions", secrets: "BM_TOKEN" },
  { key: "sessions.details", namespace: "sessions", methodName: "details", httpMethod: "GET", path: "/sessions", params: [], body: false, mutation: false, docs: "Session Session Details", secrets: "BM_TOKEN, BM_TEST_SESSION_ID" },
  { key: "sessions.coplay", namespace: "sessions", methodName: "coplay", httpMethod: "GET", path: "/sessions/{sessionId}/relationships/coplay", params: ["sessionId"], body: false, mutation: false, docs: "Session Sessions CoPlay", secrets: "BM_TOKEN, BM_TEST_SESSION_ID" }
] as const satisfies readonly EndpointDefinition[];

export const NAMESPACE_NAMES = [
  "bans",
  "banLists",
  "banListExemptions",
  "banListInvites",
  "nativeBans",
  "commandsActivity",
  "coplay",
  "dataPoints",
  "files",
  "games",
  "gameFeatures",
  "players",
  "playerIdentifiers",
  "playerFlags",
  "playerNotes",
  "relatedPlayerQueries",
  "playerQueryResults",
  "reservedSlots",
  "servers",
  "serverGroups",
  "sessions",
  "organizations",
  "organizationFriends",
  "stats",
  "users"
] as const;

export type Endpoint = (typeof ENDPOINTS)[number];
export type EndpointKey = Endpoint["key"];
export type EndpointNamespace = Endpoint["namespace"];
export type NamespaceName = (typeof NAMESPACE_NAMES)[number];

export const ENDPOINTS_BY_KEY = Object.fromEntries(
  ENDPOINTS.map((endpoint) => [endpoint.key, endpoint])
) as { readonly [K in EndpointKey]: Extract<Endpoint, { key: K }> };
