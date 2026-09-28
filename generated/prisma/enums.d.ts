export declare const stories_status: {
    readonly Ongoing: "Ongoing";
    readonly Completed: "Completed";
    readonly Hiatus: "Hiatus";
};
export type stories_status = (typeof stories_status)[keyof typeof stories_status];
export declare const stories_story_type: {
    readonly Comic: "Comic";
    readonly Novel: "Novel";
};
export type stories_story_type = (typeof stories_story_type)[keyof typeof stories_story_type];
export declare const notifications_type: {
    readonly new_chapter: "new_chapter";
    readonly comment_reply: "comment_reply";
    readonly system: "system";
};
export type notifications_type = (typeof notifications_type)[keyof typeof notifications_type];
export declare const user_roles_name: {
    readonly user: "user";
    readonly moderator: "moderator";
    readonly admin: "admin";
};
export type user_roles_name = (typeof user_roles_name)[keyof typeof user_roles_name];
export declare const user_status_name: {
    readonly active: "active";
    readonly inactive: "inactive";
    readonly ban: "ban";
};
export type user_status_name = (typeof user_status_name)[keyof typeof user_status_name];
