import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type usersModel = runtime.Types.Result.DefaultSelection<Prisma.$usersPayload>;
export type AggregateUsers = {
    _count: UsersCountAggregateOutputType | null;
    _avg: UsersAvgAggregateOutputType | null;
    _sum: UsersSumAggregateOutputType | null;
    _min: UsersMinAggregateOutputType | null;
    _max: UsersMaxAggregateOutputType | null;
};
export type UsersAvgAggregateOutputType = {
    idUser: number | null;
};
export type UsersSumAggregateOutputType = {
    idUser: number | null;
};
export type UsersMinAggregateOutputType = {
    idUser: number | null;
    userName: string | null;
    email: string | null;
    avatar: string | null;
    create_at: Date | null;
    last_update: Date | null;
    password: string | null;
    role_id: string | null;
    status_id: string | null;
};
export type UsersMaxAggregateOutputType = {
    idUser: number | null;
    userName: string | null;
    email: string | null;
    avatar: string | null;
    create_at: Date | null;
    last_update: Date | null;
    password: string | null;
    role_id: string | null;
    status_id: string | null;
};
export type UsersCountAggregateOutputType = {
    idUser: number;
    userName: number;
    email: number;
    avatar: number;
    create_at: number;
    last_update: number;
    password: number;
    role_id: number;
    status_id: number;
    _all: number;
};
export type UsersAvgAggregateInputType = {
    idUser?: true;
};
export type UsersSumAggregateInputType = {
    idUser?: true;
};
export type UsersMinAggregateInputType = {
    idUser?: true;
    userName?: true;
    email?: true;
    avatar?: true;
    create_at?: true;
    last_update?: true;
    password?: true;
    role_id?: true;
    status_id?: true;
};
export type UsersMaxAggregateInputType = {
    idUser?: true;
    userName?: true;
    email?: true;
    avatar?: true;
    create_at?: true;
    last_update?: true;
    password?: true;
    role_id?: true;
    status_id?: true;
};
export type UsersCountAggregateInputType = {
    idUser?: true;
    userName?: true;
    email?: true;
    avatar?: true;
    create_at?: true;
    last_update?: true;
    password?: true;
    role_id?: true;
    status_id?: true;
    _all?: true;
};
export type UsersAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.usersWhereInput;
    orderBy?: Prisma.usersOrderByWithRelationInput | Prisma.usersOrderByWithRelationInput[];
    cursor?: Prisma.usersWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | UsersCountAggregateInputType;
    _avg?: UsersAvgAggregateInputType;
    _sum?: UsersSumAggregateInputType;
    _min?: UsersMinAggregateInputType;
    _max?: UsersMaxAggregateInputType;
};
export type GetUsersAggregateType<T extends UsersAggregateArgs> = {
    [P in keyof T & keyof AggregateUsers]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateUsers[P]> : Prisma.GetScalarType<T[P], AggregateUsers[P]>;
};
export type usersGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.usersWhereInput;
    orderBy?: Prisma.usersOrderByWithAggregationInput | Prisma.usersOrderByWithAggregationInput[];
    by: Prisma.UsersScalarFieldEnum[] | Prisma.UsersScalarFieldEnum;
    having?: Prisma.usersScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: UsersCountAggregateInputType | true;
    _avg?: UsersAvgAggregateInputType;
    _sum?: UsersSumAggregateInputType;
    _min?: UsersMinAggregateInputType;
    _max?: UsersMaxAggregateInputType;
};
export type UsersGroupByOutputType = {
    idUser: number;
    userName: string;
    email: string;
    avatar: string | null;
    create_at: Date;
    last_update: Date;
    password: string;
    role_id: string;
    status_id: string;
    _count: UsersCountAggregateOutputType | null;
    _avg: UsersAvgAggregateOutputType | null;
    _sum: UsersSumAggregateOutputType | null;
    _min: UsersMinAggregateOutputType | null;
    _max: UsersMaxAggregateOutputType | null;
};
export type GetUsersGroupByPayload<T extends usersGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<UsersGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof UsersGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], UsersGroupByOutputType[P]> : Prisma.GetScalarType<T[P], UsersGroupByOutputType[P]>;
}>>;
export type usersWhereInput = {
    AND?: Prisma.usersWhereInput | Prisma.usersWhereInput[];
    OR?: Prisma.usersWhereInput[];
    NOT?: Prisma.usersWhereInput | Prisma.usersWhereInput[];
    idUser?: Prisma.IntFilter<"users"> | number;
    userName?: Prisma.StringFilter<"users"> | string;
    email?: Prisma.StringFilter<"users"> | string;
    avatar?: Prisma.StringNullableFilter<"users"> | string | null;
    create_at?: Prisma.DateTimeFilter<"users"> | Date | string;
    last_update?: Prisma.DateTimeFilter<"users"> | Date | string;
    password?: Prisma.StringFilter<"users"> | string;
    role_id?: Prisma.StringFilter<"users"> | string;
    status_id?: Prisma.StringFilter<"users"> | string;
    roles?: Prisma.XOR<Prisma.User_rolesScalarRelationFilter, Prisma.user_rolesWhereInput>;
    statuses?: Prisma.XOR<Prisma.User_statusScalarRelationFilter, Prisma.user_statusWhereInput>;
    refresh_tokens?: Prisma.Refresh_tokensListRelationFilter;
    history_reading?: Prisma.History_readingListRelationFilter;
    bookmarks?: Prisma.BookmarksListRelationFilter;
    ratings?: Prisma.RatingsListRelationFilter;
    comments?: Prisma.CommentsListRelationFilter;
    notifications?: Prisma.NotificationsListRelationFilter;
    source_notifications?: Prisma.NotificationsListRelationFilter;
};
export type usersOrderByWithRelationInput = {
    idUser?: Prisma.SortOrder;
    userName?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    avatar?: Prisma.SortOrderInput | Prisma.SortOrder;
    create_at?: Prisma.SortOrder;
    last_update?: Prisma.SortOrder;
    password?: Prisma.SortOrder;
    role_id?: Prisma.SortOrder;
    status_id?: Prisma.SortOrder;
    roles?: Prisma.user_rolesOrderByWithRelationInput;
    statuses?: Prisma.user_statusOrderByWithRelationInput;
    refresh_tokens?: Prisma.refresh_tokensOrderByRelationAggregateInput;
    history_reading?: Prisma.history_readingOrderByRelationAggregateInput;
    bookmarks?: Prisma.bookmarksOrderByRelationAggregateInput;
    ratings?: Prisma.ratingsOrderByRelationAggregateInput;
    comments?: Prisma.commentsOrderByRelationAggregateInput;
    notifications?: Prisma.notificationsOrderByRelationAggregateInput;
    source_notifications?: Prisma.notificationsOrderByRelationAggregateInput;
    _relevance?: Prisma.usersOrderByRelevanceInput;
};
export type usersWhereUniqueInput = Prisma.AtLeast<{
    idUser?: number;
    userName?: string;
    email?: string;
    AND?: Prisma.usersWhereInput | Prisma.usersWhereInput[];
    OR?: Prisma.usersWhereInput[];
    NOT?: Prisma.usersWhereInput | Prisma.usersWhereInput[];
    avatar?: Prisma.StringNullableFilter<"users"> | string | null;
    create_at?: Prisma.DateTimeFilter<"users"> | Date | string;
    last_update?: Prisma.DateTimeFilter<"users"> | Date | string;
    password?: Prisma.StringFilter<"users"> | string;
    role_id?: Prisma.StringFilter<"users"> | string;
    status_id?: Prisma.StringFilter<"users"> | string;
    roles?: Prisma.XOR<Prisma.User_rolesScalarRelationFilter, Prisma.user_rolesWhereInput>;
    statuses?: Prisma.XOR<Prisma.User_statusScalarRelationFilter, Prisma.user_statusWhereInput>;
    refresh_tokens?: Prisma.Refresh_tokensListRelationFilter;
    history_reading?: Prisma.History_readingListRelationFilter;
    bookmarks?: Prisma.BookmarksListRelationFilter;
    ratings?: Prisma.RatingsListRelationFilter;
    comments?: Prisma.CommentsListRelationFilter;
    notifications?: Prisma.NotificationsListRelationFilter;
    source_notifications?: Prisma.NotificationsListRelationFilter;
}, "idUser" | "idUser" | "userName" | "email">;
export type usersOrderByWithAggregationInput = {
    idUser?: Prisma.SortOrder;
    userName?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    avatar?: Prisma.SortOrderInput | Prisma.SortOrder;
    create_at?: Prisma.SortOrder;
    last_update?: Prisma.SortOrder;
    password?: Prisma.SortOrder;
    role_id?: Prisma.SortOrder;
    status_id?: Prisma.SortOrder;
    _count?: Prisma.usersCountOrderByAggregateInput;
    _avg?: Prisma.usersAvgOrderByAggregateInput;
    _max?: Prisma.usersMaxOrderByAggregateInput;
    _min?: Prisma.usersMinOrderByAggregateInput;
    _sum?: Prisma.usersSumOrderByAggregateInput;
};
export type usersScalarWhereWithAggregatesInput = {
    AND?: Prisma.usersScalarWhereWithAggregatesInput | Prisma.usersScalarWhereWithAggregatesInput[];
    OR?: Prisma.usersScalarWhereWithAggregatesInput[];
    NOT?: Prisma.usersScalarWhereWithAggregatesInput | Prisma.usersScalarWhereWithAggregatesInput[];
    idUser?: Prisma.IntWithAggregatesFilter<"users"> | number;
    userName?: Prisma.StringWithAggregatesFilter<"users"> | string;
    email?: Prisma.StringWithAggregatesFilter<"users"> | string;
    avatar?: Prisma.StringNullableWithAggregatesFilter<"users"> | string | null;
    create_at?: Prisma.DateTimeWithAggregatesFilter<"users"> | Date | string;
    last_update?: Prisma.DateTimeWithAggregatesFilter<"users"> | Date | string;
    password?: Prisma.StringWithAggregatesFilter<"users"> | string;
    role_id?: Prisma.StringWithAggregatesFilter<"users"> | string;
    status_id?: Prisma.StringWithAggregatesFilter<"users"> | string;
};
export type usersCreateInput = {
    userName: string;
    email: string;
    avatar?: string | null;
    create_at: Date | string;
    last_update: Date | string;
    password: string;
    roles: Prisma.user_rolesCreateNestedOneWithoutUsersInput;
    statuses: Prisma.user_statusCreateNestedOneWithoutUsersInput;
    refresh_tokens?: Prisma.refresh_tokensCreateNestedManyWithoutUsersInput;
    history_reading?: Prisma.history_readingCreateNestedManyWithoutUsersInput;
    bookmarks?: Prisma.bookmarksCreateNestedManyWithoutUsersInput;
    ratings?: Prisma.ratingsCreateNestedManyWithoutUsersInput;
    comments?: Prisma.commentsCreateNestedManyWithoutUsersInput;
    notifications?: Prisma.notificationsCreateNestedManyWithoutUsersInput;
    source_notifications?: Prisma.notificationsCreateNestedManyWithoutSource_userInput;
};
export type usersUncheckedCreateInput = {
    idUser?: number;
    userName: string;
    email: string;
    avatar?: string | null;
    create_at: Date | string;
    last_update: Date | string;
    password: string;
    role_id: string;
    status_id: string;
    refresh_tokens?: Prisma.refresh_tokensUncheckedCreateNestedManyWithoutUsersInput;
    history_reading?: Prisma.history_readingUncheckedCreateNestedManyWithoutUsersInput;
    bookmarks?: Prisma.bookmarksUncheckedCreateNestedManyWithoutUsersInput;
    ratings?: Prisma.ratingsUncheckedCreateNestedManyWithoutUsersInput;
    comments?: Prisma.commentsUncheckedCreateNestedManyWithoutUsersInput;
    notifications?: Prisma.notificationsUncheckedCreateNestedManyWithoutUsersInput;
    source_notifications?: Prisma.notificationsUncheckedCreateNestedManyWithoutSource_userInput;
};
export type usersUpdateInput = {
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    create_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_update?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    roles?: Prisma.user_rolesUpdateOneRequiredWithoutUsersNestedInput;
    statuses?: Prisma.user_statusUpdateOneRequiredWithoutUsersNestedInput;
    refresh_tokens?: Prisma.refresh_tokensUpdateManyWithoutUsersNestedInput;
    history_reading?: Prisma.history_readingUpdateManyWithoutUsersNestedInput;
    bookmarks?: Prisma.bookmarksUpdateManyWithoutUsersNestedInput;
    ratings?: Prisma.ratingsUpdateManyWithoutUsersNestedInput;
    comments?: Prisma.commentsUpdateManyWithoutUsersNestedInput;
    notifications?: Prisma.notificationsUpdateManyWithoutUsersNestedInput;
    source_notifications?: Prisma.notificationsUpdateManyWithoutSource_userNestedInput;
};
export type usersUncheckedUpdateInput = {
    idUser?: Prisma.IntFieldUpdateOperationsInput | number;
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    create_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_update?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role_id?: Prisma.StringFieldUpdateOperationsInput | string;
    status_id?: Prisma.StringFieldUpdateOperationsInput | string;
    refresh_tokens?: Prisma.refresh_tokensUncheckedUpdateManyWithoutUsersNestedInput;
    history_reading?: Prisma.history_readingUncheckedUpdateManyWithoutUsersNestedInput;
    bookmarks?: Prisma.bookmarksUncheckedUpdateManyWithoutUsersNestedInput;
    ratings?: Prisma.ratingsUncheckedUpdateManyWithoutUsersNestedInput;
    comments?: Prisma.commentsUncheckedUpdateManyWithoutUsersNestedInput;
    notifications?: Prisma.notificationsUncheckedUpdateManyWithoutUsersNestedInput;
    source_notifications?: Prisma.notificationsUncheckedUpdateManyWithoutSource_userNestedInput;
};
export type usersCreateManyInput = {
    idUser?: number;
    userName: string;
    email: string;
    avatar?: string | null;
    create_at: Date | string;
    last_update: Date | string;
    password: string;
    role_id: string;
    status_id: string;
};
export type usersUpdateManyMutationInput = {
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    create_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_update?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type usersUncheckedUpdateManyInput = {
    idUser?: Prisma.IntFieldUpdateOperationsInput | number;
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    create_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_update?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role_id?: Prisma.StringFieldUpdateOperationsInput | string;
    status_id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type usersOrderByRelevanceInput = {
    fields: Prisma.usersOrderByRelevanceFieldEnum | Prisma.usersOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type usersCountOrderByAggregateInput = {
    idUser?: Prisma.SortOrder;
    userName?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    avatar?: Prisma.SortOrder;
    create_at?: Prisma.SortOrder;
    last_update?: Prisma.SortOrder;
    password?: Prisma.SortOrder;
    role_id?: Prisma.SortOrder;
    status_id?: Prisma.SortOrder;
};
export type usersAvgOrderByAggregateInput = {
    idUser?: Prisma.SortOrder;
};
export type usersMaxOrderByAggregateInput = {
    idUser?: Prisma.SortOrder;
    userName?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    avatar?: Prisma.SortOrder;
    create_at?: Prisma.SortOrder;
    last_update?: Prisma.SortOrder;
    password?: Prisma.SortOrder;
    role_id?: Prisma.SortOrder;
    status_id?: Prisma.SortOrder;
};
export type usersMinOrderByAggregateInput = {
    idUser?: Prisma.SortOrder;
    userName?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    avatar?: Prisma.SortOrder;
    create_at?: Prisma.SortOrder;
    last_update?: Prisma.SortOrder;
    password?: Prisma.SortOrder;
    role_id?: Prisma.SortOrder;
    status_id?: Prisma.SortOrder;
};
export type usersSumOrderByAggregateInput = {
    idUser?: Prisma.SortOrder;
};
export type UsersScalarRelationFilter = {
    is?: Prisma.usersWhereInput;
    isNot?: Prisma.usersWhereInput;
};
export type UsersNullableScalarRelationFilter = {
    is?: Prisma.usersWhereInput | null;
    isNot?: Prisma.usersWhereInput | null;
};
export type UsersListRelationFilter = {
    every?: Prisma.usersWhereInput;
    some?: Prisma.usersWhereInput;
    none?: Prisma.usersWhereInput;
};
export type usersOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string;
};
export type usersCreateNestedOneWithoutRefresh_tokensInput = {
    create?: Prisma.XOR<Prisma.usersCreateWithoutRefresh_tokensInput, Prisma.usersUncheckedCreateWithoutRefresh_tokensInput>;
    connectOrCreate?: Prisma.usersCreateOrConnectWithoutRefresh_tokensInput;
    connect?: Prisma.usersWhereUniqueInput;
};
export type usersUpdateOneRequiredWithoutRefresh_tokensNestedInput = {
    create?: Prisma.XOR<Prisma.usersCreateWithoutRefresh_tokensInput, Prisma.usersUncheckedCreateWithoutRefresh_tokensInput>;
    connectOrCreate?: Prisma.usersCreateOrConnectWithoutRefresh_tokensInput;
    upsert?: Prisma.usersUpsertWithoutRefresh_tokensInput;
    connect?: Prisma.usersWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.usersUpdateToOneWithWhereWithoutRefresh_tokensInput, Prisma.usersUpdateWithoutRefresh_tokensInput>, Prisma.usersUncheckedUpdateWithoutRefresh_tokensInput>;
};
export type usersCreateNestedOneWithoutHistory_readingInput = {
    create?: Prisma.XOR<Prisma.usersCreateWithoutHistory_readingInput, Prisma.usersUncheckedCreateWithoutHistory_readingInput>;
    connectOrCreate?: Prisma.usersCreateOrConnectWithoutHistory_readingInput;
    connect?: Prisma.usersWhereUniqueInput;
};
export type usersUpdateOneRequiredWithoutHistory_readingNestedInput = {
    create?: Prisma.XOR<Prisma.usersCreateWithoutHistory_readingInput, Prisma.usersUncheckedCreateWithoutHistory_readingInput>;
    connectOrCreate?: Prisma.usersCreateOrConnectWithoutHistory_readingInput;
    upsert?: Prisma.usersUpsertWithoutHistory_readingInput;
    connect?: Prisma.usersWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.usersUpdateToOneWithWhereWithoutHistory_readingInput, Prisma.usersUpdateWithoutHistory_readingInput>, Prisma.usersUncheckedUpdateWithoutHistory_readingInput>;
};
export type usersCreateNestedOneWithoutBookmarksInput = {
    create?: Prisma.XOR<Prisma.usersCreateWithoutBookmarksInput, Prisma.usersUncheckedCreateWithoutBookmarksInput>;
    connectOrCreate?: Prisma.usersCreateOrConnectWithoutBookmarksInput;
    connect?: Prisma.usersWhereUniqueInput;
};
export type usersUpdateOneRequiredWithoutBookmarksNestedInput = {
    create?: Prisma.XOR<Prisma.usersCreateWithoutBookmarksInput, Prisma.usersUncheckedCreateWithoutBookmarksInput>;
    connectOrCreate?: Prisma.usersCreateOrConnectWithoutBookmarksInput;
    upsert?: Prisma.usersUpsertWithoutBookmarksInput;
    connect?: Prisma.usersWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.usersUpdateToOneWithWhereWithoutBookmarksInput, Prisma.usersUpdateWithoutBookmarksInput>, Prisma.usersUncheckedUpdateWithoutBookmarksInput>;
};
export type usersCreateNestedOneWithoutRatingsInput = {
    create?: Prisma.XOR<Prisma.usersCreateWithoutRatingsInput, Prisma.usersUncheckedCreateWithoutRatingsInput>;
    connectOrCreate?: Prisma.usersCreateOrConnectWithoutRatingsInput;
    connect?: Prisma.usersWhereUniqueInput;
};
export type usersUpdateOneRequiredWithoutRatingsNestedInput = {
    create?: Prisma.XOR<Prisma.usersCreateWithoutRatingsInput, Prisma.usersUncheckedCreateWithoutRatingsInput>;
    connectOrCreate?: Prisma.usersCreateOrConnectWithoutRatingsInput;
    upsert?: Prisma.usersUpsertWithoutRatingsInput;
    connect?: Prisma.usersWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.usersUpdateToOneWithWhereWithoutRatingsInput, Prisma.usersUpdateWithoutRatingsInput>, Prisma.usersUncheckedUpdateWithoutRatingsInput>;
};
export type usersCreateNestedOneWithoutCommentsInput = {
    create?: Prisma.XOR<Prisma.usersCreateWithoutCommentsInput, Prisma.usersUncheckedCreateWithoutCommentsInput>;
    connectOrCreate?: Prisma.usersCreateOrConnectWithoutCommentsInput;
    connect?: Prisma.usersWhereUniqueInput;
};
export type usersUpdateOneRequiredWithoutCommentsNestedInput = {
    create?: Prisma.XOR<Prisma.usersCreateWithoutCommentsInput, Prisma.usersUncheckedCreateWithoutCommentsInput>;
    connectOrCreate?: Prisma.usersCreateOrConnectWithoutCommentsInput;
    upsert?: Prisma.usersUpsertWithoutCommentsInput;
    connect?: Prisma.usersWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.usersUpdateToOneWithWhereWithoutCommentsInput, Prisma.usersUpdateWithoutCommentsInput>, Prisma.usersUncheckedUpdateWithoutCommentsInput>;
};
export type usersCreateNestedOneWithoutNotificationsInput = {
    create?: Prisma.XOR<Prisma.usersCreateWithoutNotificationsInput, Prisma.usersUncheckedCreateWithoutNotificationsInput>;
    connectOrCreate?: Prisma.usersCreateOrConnectWithoutNotificationsInput;
    connect?: Prisma.usersWhereUniqueInput;
};
export type usersCreateNestedOneWithoutSource_notificationsInput = {
    create?: Prisma.XOR<Prisma.usersCreateWithoutSource_notificationsInput, Prisma.usersUncheckedCreateWithoutSource_notificationsInput>;
    connectOrCreate?: Prisma.usersCreateOrConnectWithoutSource_notificationsInput;
    connect?: Prisma.usersWhereUniqueInput;
};
export type usersUpdateOneRequiredWithoutNotificationsNestedInput = {
    create?: Prisma.XOR<Prisma.usersCreateWithoutNotificationsInput, Prisma.usersUncheckedCreateWithoutNotificationsInput>;
    connectOrCreate?: Prisma.usersCreateOrConnectWithoutNotificationsInput;
    upsert?: Prisma.usersUpsertWithoutNotificationsInput;
    connect?: Prisma.usersWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.usersUpdateToOneWithWhereWithoutNotificationsInput, Prisma.usersUpdateWithoutNotificationsInput>, Prisma.usersUncheckedUpdateWithoutNotificationsInput>;
};
export type usersUpdateOneWithoutSource_notificationsNestedInput = {
    create?: Prisma.XOR<Prisma.usersCreateWithoutSource_notificationsInput, Prisma.usersUncheckedCreateWithoutSource_notificationsInput>;
    connectOrCreate?: Prisma.usersCreateOrConnectWithoutSource_notificationsInput;
    upsert?: Prisma.usersUpsertWithoutSource_notificationsInput;
    disconnect?: Prisma.usersWhereInput | boolean;
    delete?: Prisma.usersWhereInput | boolean;
    connect?: Prisma.usersWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.usersUpdateToOneWithWhereWithoutSource_notificationsInput, Prisma.usersUpdateWithoutSource_notificationsInput>, Prisma.usersUncheckedUpdateWithoutSource_notificationsInput>;
};
export type usersCreateNestedManyWithoutRolesInput = {
    create?: Prisma.XOR<Prisma.usersCreateWithoutRolesInput, Prisma.usersUncheckedCreateWithoutRolesInput> | Prisma.usersCreateWithoutRolesInput[] | Prisma.usersUncheckedCreateWithoutRolesInput[];
    connectOrCreate?: Prisma.usersCreateOrConnectWithoutRolesInput | Prisma.usersCreateOrConnectWithoutRolesInput[];
    createMany?: Prisma.usersCreateManyRolesInputEnvelope;
    connect?: Prisma.usersWhereUniqueInput | Prisma.usersWhereUniqueInput[];
};
export type usersUncheckedCreateNestedManyWithoutRolesInput = {
    create?: Prisma.XOR<Prisma.usersCreateWithoutRolesInput, Prisma.usersUncheckedCreateWithoutRolesInput> | Prisma.usersCreateWithoutRolesInput[] | Prisma.usersUncheckedCreateWithoutRolesInput[];
    connectOrCreate?: Prisma.usersCreateOrConnectWithoutRolesInput | Prisma.usersCreateOrConnectWithoutRolesInput[];
    createMany?: Prisma.usersCreateManyRolesInputEnvelope;
    connect?: Prisma.usersWhereUniqueInput | Prisma.usersWhereUniqueInput[];
};
export type usersUpdateManyWithoutRolesNestedInput = {
    create?: Prisma.XOR<Prisma.usersCreateWithoutRolesInput, Prisma.usersUncheckedCreateWithoutRolesInput> | Prisma.usersCreateWithoutRolesInput[] | Prisma.usersUncheckedCreateWithoutRolesInput[];
    connectOrCreate?: Prisma.usersCreateOrConnectWithoutRolesInput | Prisma.usersCreateOrConnectWithoutRolesInput[];
    upsert?: Prisma.usersUpsertWithWhereUniqueWithoutRolesInput | Prisma.usersUpsertWithWhereUniqueWithoutRolesInput[];
    createMany?: Prisma.usersCreateManyRolesInputEnvelope;
    set?: Prisma.usersWhereUniqueInput | Prisma.usersWhereUniqueInput[];
    disconnect?: Prisma.usersWhereUniqueInput | Prisma.usersWhereUniqueInput[];
    delete?: Prisma.usersWhereUniqueInput | Prisma.usersWhereUniqueInput[];
    connect?: Prisma.usersWhereUniqueInput | Prisma.usersWhereUniqueInput[];
    update?: Prisma.usersUpdateWithWhereUniqueWithoutRolesInput | Prisma.usersUpdateWithWhereUniqueWithoutRolesInput[];
    updateMany?: Prisma.usersUpdateManyWithWhereWithoutRolesInput | Prisma.usersUpdateManyWithWhereWithoutRolesInput[];
    deleteMany?: Prisma.usersScalarWhereInput | Prisma.usersScalarWhereInput[];
};
export type usersUncheckedUpdateManyWithoutRolesNestedInput = {
    create?: Prisma.XOR<Prisma.usersCreateWithoutRolesInput, Prisma.usersUncheckedCreateWithoutRolesInput> | Prisma.usersCreateWithoutRolesInput[] | Prisma.usersUncheckedCreateWithoutRolesInput[];
    connectOrCreate?: Prisma.usersCreateOrConnectWithoutRolesInput | Prisma.usersCreateOrConnectWithoutRolesInput[];
    upsert?: Prisma.usersUpsertWithWhereUniqueWithoutRolesInput | Prisma.usersUpsertWithWhereUniqueWithoutRolesInput[];
    createMany?: Prisma.usersCreateManyRolesInputEnvelope;
    set?: Prisma.usersWhereUniqueInput | Prisma.usersWhereUniqueInput[];
    disconnect?: Prisma.usersWhereUniqueInput | Prisma.usersWhereUniqueInput[];
    delete?: Prisma.usersWhereUniqueInput | Prisma.usersWhereUniqueInput[];
    connect?: Prisma.usersWhereUniqueInput | Prisma.usersWhereUniqueInput[];
    update?: Prisma.usersUpdateWithWhereUniqueWithoutRolesInput | Prisma.usersUpdateWithWhereUniqueWithoutRolesInput[];
    updateMany?: Prisma.usersUpdateManyWithWhereWithoutRolesInput | Prisma.usersUpdateManyWithWhereWithoutRolesInput[];
    deleteMany?: Prisma.usersScalarWhereInput | Prisma.usersScalarWhereInput[];
};
export type usersCreateNestedManyWithoutStatusesInput = {
    create?: Prisma.XOR<Prisma.usersCreateWithoutStatusesInput, Prisma.usersUncheckedCreateWithoutStatusesInput> | Prisma.usersCreateWithoutStatusesInput[] | Prisma.usersUncheckedCreateWithoutStatusesInput[];
    connectOrCreate?: Prisma.usersCreateOrConnectWithoutStatusesInput | Prisma.usersCreateOrConnectWithoutStatusesInput[];
    createMany?: Prisma.usersCreateManyStatusesInputEnvelope;
    connect?: Prisma.usersWhereUniqueInput | Prisma.usersWhereUniqueInput[];
};
export type usersUncheckedCreateNestedManyWithoutStatusesInput = {
    create?: Prisma.XOR<Prisma.usersCreateWithoutStatusesInput, Prisma.usersUncheckedCreateWithoutStatusesInput> | Prisma.usersCreateWithoutStatusesInput[] | Prisma.usersUncheckedCreateWithoutStatusesInput[];
    connectOrCreate?: Prisma.usersCreateOrConnectWithoutStatusesInput | Prisma.usersCreateOrConnectWithoutStatusesInput[];
    createMany?: Prisma.usersCreateManyStatusesInputEnvelope;
    connect?: Prisma.usersWhereUniqueInput | Prisma.usersWhereUniqueInput[];
};
export type usersUpdateManyWithoutStatusesNestedInput = {
    create?: Prisma.XOR<Prisma.usersCreateWithoutStatusesInput, Prisma.usersUncheckedCreateWithoutStatusesInput> | Prisma.usersCreateWithoutStatusesInput[] | Prisma.usersUncheckedCreateWithoutStatusesInput[];
    connectOrCreate?: Prisma.usersCreateOrConnectWithoutStatusesInput | Prisma.usersCreateOrConnectWithoutStatusesInput[];
    upsert?: Prisma.usersUpsertWithWhereUniqueWithoutStatusesInput | Prisma.usersUpsertWithWhereUniqueWithoutStatusesInput[];
    createMany?: Prisma.usersCreateManyStatusesInputEnvelope;
    set?: Prisma.usersWhereUniqueInput | Prisma.usersWhereUniqueInput[];
    disconnect?: Prisma.usersWhereUniqueInput | Prisma.usersWhereUniqueInput[];
    delete?: Prisma.usersWhereUniqueInput | Prisma.usersWhereUniqueInput[];
    connect?: Prisma.usersWhereUniqueInput | Prisma.usersWhereUniqueInput[];
    update?: Prisma.usersUpdateWithWhereUniqueWithoutStatusesInput | Prisma.usersUpdateWithWhereUniqueWithoutStatusesInput[];
    updateMany?: Prisma.usersUpdateManyWithWhereWithoutStatusesInput | Prisma.usersUpdateManyWithWhereWithoutStatusesInput[];
    deleteMany?: Prisma.usersScalarWhereInput | Prisma.usersScalarWhereInput[];
};
export type usersUncheckedUpdateManyWithoutStatusesNestedInput = {
    create?: Prisma.XOR<Prisma.usersCreateWithoutStatusesInput, Prisma.usersUncheckedCreateWithoutStatusesInput> | Prisma.usersCreateWithoutStatusesInput[] | Prisma.usersUncheckedCreateWithoutStatusesInput[];
    connectOrCreate?: Prisma.usersCreateOrConnectWithoutStatusesInput | Prisma.usersCreateOrConnectWithoutStatusesInput[];
    upsert?: Prisma.usersUpsertWithWhereUniqueWithoutStatusesInput | Prisma.usersUpsertWithWhereUniqueWithoutStatusesInput[];
    createMany?: Prisma.usersCreateManyStatusesInputEnvelope;
    set?: Prisma.usersWhereUniqueInput | Prisma.usersWhereUniqueInput[];
    disconnect?: Prisma.usersWhereUniqueInput | Prisma.usersWhereUniqueInput[];
    delete?: Prisma.usersWhereUniqueInput | Prisma.usersWhereUniqueInput[];
    connect?: Prisma.usersWhereUniqueInput | Prisma.usersWhereUniqueInput[];
    update?: Prisma.usersUpdateWithWhereUniqueWithoutStatusesInput | Prisma.usersUpdateWithWhereUniqueWithoutStatusesInput[];
    updateMany?: Prisma.usersUpdateManyWithWhereWithoutStatusesInput | Prisma.usersUpdateManyWithWhereWithoutStatusesInput[];
    deleteMany?: Prisma.usersScalarWhereInput | Prisma.usersScalarWhereInput[];
};
export type usersCreateWithoutRefresh_tokensInput = {
    userName: string;
    email: string;
    avatar?: string | null;
    create_at: Date | string;
    last_update: Date | string;
    password: string;
    roles: Prisma.user_rolesCreateNestedOneWithoutUsersInput;
    statuses: Prisma.user_statusCreateNestedOneWithoutUsersInput;
    history_reading?: Prisma.history_readingCreateNestedManyWithoutUsersInput;
    bookmarks?: Prisma.bookmarksCreateNestedManyWithoutUsersInput;
    ratings?: Prisma.ratingsCreateNestedManyWithoutUsersInput;
    comments?: Prisma.commentsCreateNestedManyWithoutUsersInput;
    notifications?: Prisma.notificationsCreateNestedManyWithoutUsersInput;
    source_notifications?: Prisma.notificationsCreateNestedManyWithoutSource_userInput;
};
export type usersUncheckedCreateWithoutRefresh_tokensInput = {
    idUser?: number;
    userName: string;
    email: string;
    avatar?: string | null;
    create_at: Date | string;
    last_update: Date | string;
    password: string;
    role_id: string;
    status_id: string;
    history_reading?: Prisma.history_readingUncheckedCreateNestedManyWithoutUsersInput;
    bookmarks?: Prisma.bookmarksUncheckedCreateNestedManyWithoutUsersInput;
    ratings?: Prisma.ratingsUncheckedCreateNestedManyWithoutUsersInput;
    comments?: Prisma.commentsUncheckedCreateNestedManyWithoutUsersInput;
    notifications?: Prisma.notificationsUncheckedCreateNestedManyWithoutUsersInput;
    source_notifications?: Prisma.notificationsUncheckedCreateNestedManyWithoutSource_userInput;
};
export type usersCreateOrConnectWithoutRefresh_tokensInput = {
    where: Prisma.usersWhereUniqueInput;
    create: Prisma.XOR<Prisma.usersCreateWithoutRefresh_tokensInput, Prisma.usersUncheckedCreateWithoutRefresh_tokensInput>;
};
export type usersUpsertWithoutRefresh_tokensInput = {
    update: Prisma.XOR<Prisma.usersUpdateWithoutRefresh_tokensInput, Prisma.usersUncheckedUpdateWithoutRefresh_tokensInput>;
    create: Prisma.XOR<Prisma.usersCreateWithoutRefresh_tokensInput, Prisma.usersUncheckedCreateWithoutRefresh_tokensInput>;
    where?: Prisma.usersWhereInput;
};
export type usersUpdateToOneWithWhereWithoutRefresh_tokensInput = {
    where?: Prisma.usersWhereInput;
    data: Prisma.XOR<Prisma.usersUpdateWithoutRefresh_tokensInput, Prisma.usersUncheckedUpdateWithoutRefresh_tokensInput>;
};
export type usersUpdateWithoutRefresh_tokensInput = {
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    create_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_update?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    roles?: Prisma.user_rolesUpdateOneRequiredWithoutUsersNestedInput;
    statuses?: Prisma.user_statusUpdateOneRequiredWithoutUsersNestedInput;
    history_reading?: Prisma.history_readingUpdateManyWithoutUsersNestedInput;
    bookmarks?: Prisma.bookmarksUpdateManyWithoutUsersNestedInput;
    ratings?: Prisma.ratingsUpdateManyWithoutUsersNestedInput;
    comments?: Prisma.commentsUpdateManyWithoutUsersNestedInput;
    notifications?: Prisma.notificationsUpdateManyWithoutUsersNestedInput;
    source_notifications?: Prisma.notificationsUpdateManyWithoutSource_userNestedInput;
};
export type usersUncheckedUpdateWithoutRefresh_tokensInput = {
    idUser?: Prisma.IntFieldUpdateOperationsInput | number;
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    create_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_update?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role_id?: Prisma.StringFieldUpdateOperationsInput | string;
    status_id?: Prisma.StringFieldUpdateOperationsInput | string;
    history_reading?: Prisma.history_readingUncheckedUpdateManyWithoutUsersNestedInput;
    bookmarks?: Prisma.bookmarksUncheckedUpdateManyWithoutUsersNestedInput;
    ratings?: Prisma.ratingsUncheckedUpdateManyWithoutUsersNestedInput;
    comments?: Prisma.commentsUncheckedUpdateManyWithoutUsersNestedInput;
    notifications?: Prisma.notificationsUncheckedUpdateManyWithoutUsersNestedInput;
    source_notifications?: Prisma.notificationsUncheckedUpdateManyWithoutSource_userNestedInput;
};
export type usersCreateWithoutHistory_readingInput = {
    userName: string;
    email: string;
    avatar?: string | null;
    create_at: Date | string;
    last_update: Date | string;
    password: string;
    roles: Prisma.user_rolesCreateNestedOneWithoutUsersInput;
    statuses: Prisma.user_statusCreateNestedOneWithoutUsersInput;
    refresh_tokens?: Prisma.refresh_tokensCreateNestedManyWithoutUsersInput;
    bookmarks?: Prisma.bookmarksCreateNestedManyWithoutUsersInput;
    ratings?: Prisma.ratingsCreateNestedManyWithoutUsersInput;
    comments?: Prisma.commentsCreateNestedManyWithoutUsersInput;
    notifications?: Prisma.notificationsCreateNestedManyWithoutUsersInput;
    source_notifications?: Prisma.notificationsCreateNestedManyWithoutSource_userInput;
};
export type usersUncheckedCreateWithoutHistory_readingInput = {
    idUser?: number;
    userName: string;
    email: string;
    avatar?: string | null;
    create_at: Date | string;
    last_update: Date | string;
    password: string;
    role_id: string;
    status_id: string;
    refresh_tokens?: Prisma.refresh_tokensUncheckedCreateNestedManyWithoutUsersInput;
    bookmarks?: Prisma.bookmarksUncheckedCreateNestedManyWithoutUsersInput;
    ratings?: Prisma.ratingsUncheckedCreateNestedManyWithoutUsersInput;
    comments?: Prisma.commentsUncheckedCreateNestedManyWithoutUsersInput;
    notifications?: Prisma.notificationsUncheckedCreateNestedManyWithoutUsersInput;
    source_notifications?: Prisma.notificationsUncheckedCreateNestedManyWithoutSource_userInput;
};
export type usersCreateOrConnectWithoutHistory_readingInput = {
    where: Prisma.usersWhereUniqueInput;
    create: Prisma.XOR<Prisma.usersCreateWithoutHistory_readingInput, Prisma.usersUncheckedCreateWithoutHistory_readingInput>;
};
export type usersUpsertWithoutHistory_readingInput = {
    update: Prisma.XOR<Prisma.usersUpdateWithoutHistory_readingInput, Prisma.usersUncheckedUpdateWithoutHistory_readingInput>;
    create: Prisma.XOR<Prisma.usersCreateWithoutHistory_readingInput, Prisma.usersUncheckedCreateWithoutHistory_readingInput>;
    where?: Prisma.usersWhereInput;
};
export type usersUpdateToOneWithWhereWithoutHistory_readingInput = {
    where?: Prisma.usersWhereInput;
    data: Prisma.XOR<Prisma.usersUpdateWithoutHistory_readingInput, Prisma.usersUncheckedUpdateWithoutHistory_readingInput>;
};
export type usersUpdateWithoutHistory_readingInput = {
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    create_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_update?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    roles?: Prisma.user_rolesUpdateOneRequiredWithoutUsersNestedInput;
    statuses?: Prisma.user_statusUpdateOneRequiredWithoutUsersNestedInput;
    refresh_tokens?: Prisma.refresh_tokensUpdateManyWithoutUsersNestedInput;
    bookmarks?: Prisma.bookmarksUpdateManyWithoutUsersNestedInput;
    ratings?: Prisma.ratingsUpdateManyWithoutUsersNestedInput;
    comments?: Prisma.commentsUpdateManyWithoutUsersNestedInput;
    notifications?: Prisma.notificationsUpdateManyWithoutUsersNestedInput;
    source_notifications?: Prisma.notificationsUpdateManyWithoutSource_userNestedInput;
};
export type usersUncheckedUpdateWithoutHistory_readingInput = {
    idUser?: Prisma.IntFieldUpdateOperationsInput | number;
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    create_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_update?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role_id?: Prisma.StringFieldUpdateOperationsInput | string;
    status_id?: Prisma.StringFieldUpdateOperationsInput | string;
    refresh_tokens?: Prisma.refresh_tokensUncheckedUpdateManyWithoutUsersNestedInput;
    bookmarks?: Prisma.bookmarksUncheckedUpdateManyWithoutUsersNestedInput;
    ratings?: Prisma.ratingsUncheckedUpdateManyWithoutUsersNestedInput;
    comments?: Prisma.commentsUncheckedUpdateManyWithoutUsersNestedInput;
    notifications?: Prisma.notificationsUncheckedUpdateManyWithoutUsersNestedInput;
    source_notifications?: Prisma.notificationsUncheckedUpdateManyWithoutSource_userNestedInput;
};
export type usersCreateWithoutBookmarksInput = {
    userName: string;
    email: string;
    avatar?: string | null;
    create_at: Date | string;
    last_update: Date | string;
    password: string;
    roles: Prisma.user_rolesCreateNestedOneWithoutUsersInput;
    statuses: Prisma.user_statusCreateNestedOneWithoutUsersInput;
    refresh_tokens?: Prisma.refresh_tokensCreateNestedManyWithoutUsersInput;
    history_reading?: Prisma.history_readingCreateNestedManyWithoutUsersInput;
    ratings?: Prisma.ratingsCreateNestedManyWithoutUsersInput;
    comments?: Prisma.commentsCreateNestedManyWithoutUsersInput;
    notifications?: Prisma.notificationsCreateNestedManyWithoutUsersInput;
    source_notifications?: Prisma.notificationsCreateNestedManyWithoutSource_userInput;
};
export type usersUncheckedCreateWithoutBookmarksInput = {
    idUser?: number;
    userName: string;
    email: string;
    avatar?: string | null;
    create_at: Date | string;
    last_update: Date | string;
    password: string;
    role_id: string;
    status_id: string;
    refresh_tokens?: Prisma.refresh_tokensUncheckedCreateNestedManyWithoutUsersInput;
    history_reading?: Prisma.history_readingUncheckedCreateNestedManyWithoutUsersInput;
    ratings?: Prisma.ratingsUncheckedCreateNestedManyWithoutUsersInput;
    comments?: Prisma.commentsUncheckedCreateNestedManyWithoutUsersInput;
    notifications?: Prisma.notificationsUncheckedCreateNestedManyWithoutUsersInput;
    source_notifications?: Prisma.notificationsUncheckedCreateNestedManyWithoutSource_userInput;
};
export type usersCreateOrConnectWithoutBookmarksInput = {
    where: Prisma.usersWhereUniqueInput;
    create: Prisma.XOR<Prisma.usersCreateWithoutBookmarksInput, Prisma.usersUncheckedCreateWithoutBookmarksInput>;
};
export type usersUpsertWithoutBookmarksInput = {
    update: Prisma.XOR<Prisma.usersUpdateWithoutBookmarksInput, Prisma.usersUncheckedUpdateWithoutBookmarksInput>;
    create: Prisma.XOR<Prisma.usersCreateWithoutBookmarksInput, Prisma.usersUncheckedCreateWithoutBookmarksInput>;
    where?: Prisma.usersWhereInput;
};
export type usersUpdateToOneWithWhereWithoutBookmarksInput = {
    where?: Prisma.usersWhereInput;
    data: Prisma.XOR<Prisma.usersUpdateWithoutBookmarksInput, Prisma.usersUncheckedUpdateWithoutBookmarksInput>;
};
export type usersUpdateWithoutBookmarksInput = {
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    create_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_update?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    roles?: Prisma.user_rolesUpdateOneRequiredWithoutUsersNestedInput;
    statuses?: Prisma.user_statusUpdateOneRequiredWithoutUsersNestedInput;
    refresh_tokens?: Prisma.refresh_tokensUpdateManyWithoutUsersNestedInput;
    history_reading?: Prisma.history_readingUpdateManyWithoutUsersNestedInput;
    ratings?: Prisma.ratingsUpdateManyWithoutUsersNestedInput;
    comments?: Prisma.commentsUpdateManyWithoutUsersNestedInput;
    notifications?: Prisma.notificationsUpdateManyWithoutUsersNestedInput;
    source_notifications?: Prisma.notificationsUpdateManyWithoutSource_userNestedInput;
};
export type usersUncheckedUpdateWithoutBookmarksInput = {
    idUser?: Prisma.IntFieldUpdateOperationsInput | number;
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    create_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_update?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role_id?: Prisma.StringFieldUpdateOperationsInput | string;
    status_id?: Prisma.StringFieldUpdateOperationsInput | string;
    refresh_tokens?: Prisma.refresh_tokensUncheckedUpdateManyWithoutUsersNestedInput;
    history_reading?: Prisma.history_readingUncheckedUpdateManyWithoutUsersNestedInput;
    ratings?: Prisma.ratingsUncheckedUpdateManyWithoutUsersNestedInput;
    comments?: Prisma.commentsUncheckedUpdateManyWithoutUsersNestedInput;
    notifications?: Prisma.notificationsUncheckedUpdateManyWithoutUsersNestedInput;
    source_notifications?: Prisma.notificationsUncheckedUpdateManyWithoutSource_userNestedInput;
};
export type usersCreateWithoutRatingsInput = {
    userName: string;
    email: string;
    avatar?: string | null;
    create_at: Date | string;
    last_update: Date | string;
    password: string;
    roles: Prisma.user_rolesCreateNestedOneWithoutUsersInput;
    statuses: Prisma.user_statusCreateNestedOneWithoutUsersInput;
    refresh_tokens?: Prisma.refresh_tokensCreateNestedManyWithoutUsersInput;
    history_reading?: Prisma.history_readingCreateNestedManyWithoutUsersInput;
    bookmarks?: Prisma.bookmarksCreateNestedManyWithoutUsersInput;
    comments?: Prisma.commentsCreateNestedManyWithoutUsersInput;
    notifications?: Prisma.notificationsCreateNestedManyWithoutUsersInput;
    source_notifications?: Prisma.notificationsCreateNestedManyWithoutSource_userInput;
};
export type usersUncheckedCreateWithoutRatingsInput = {
    idUser?: number;
    userName: string;
    email: string;
    avatar?: string | null;
    create_at: Date | string;
    last_update: Date | string;
    password: string;
    role_id: string;
    status_id: string;
    refresh_tokens?: Prisma.refresh_tokensUncheckedCreateNestedManyWithoutUsersInput;
    history_reading?: Prisma.history_readingUncheckedCreateNestedManyWithoutUsersInput;
    bookmarks?: Prisma.bookmarksUncheckedCreateNestedManyWithoutUsersInput;
    comments?: Prisma.commentsUncheckedCreateNestedManyWithoutUsersInput;
    notifications?: Prisma.notificationsUncheckedCreateNestedManyWithoutUsersInput;
    source_notifications?: Prisma.notificationsUncheckedCreateNestedManyWithoutSource_userInput;
};
export type usersCreateOrConnectWithoutRatingsInput = {
    where: Prisma.usersWhereUniqueInput;
    create: Prisma.XOR<Prisma.usersCreateWithoutRatingsInput, Prisma.usersUncheckedCreateWithoutRatingsInput>;
};
export type usersUpsertWithoutRatingsInput = {
    update: Prisma.XOR<Prisma.usersUpdateWithoutRatingsInput, Prisma.usersUncheckedUpdateWithoutRatingsInput>;
    create: Prisma.XOR<Prisma.usersCreateWithoutRatingsInput, Prisma.usersUncheckedCreateWithoutRatingsInput>;
    where?: Prisma.usersWhereInput;
};
export type usersUpdateToOneWithWhereWithoutRatingsInput = {
    where?: Prisma.usersWhereInput;
    data: Prisma.XOR<Prisma.usersUpdateWithoutRatingsInput, Prisma.usersUncheckedUpdateWithoutRatingsInput>;
};
export type usersUpdateWithoutRatingsInput = {
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    create_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_update?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    roles?: Prisma.user_rolesUpdateOneRequiredWithoutUsersNestedInput;
    statuses?: Prisma.user_statusUpdateOneRequiredWithoutUsersNestedInput;
    refresh_tokens?: Prisma.refresh_tokensUpdateManyWithoutUsersNestedInput;
    history_reading?: Prisma.history_readingUpdateManyWithoutUsersNestedInput;
    bookmarks?: Prisma.bookmarksUpdateManyWithoutUsersNestedInput;
    comments?: Prisma.commentsUpdateManyWithoutUsersNestedInput;
    notifications?: Prisma.notificationsUpdateManyWithoutUsersNestedInput;
    source_notifications?: Prisma.notificationsUpdateManyWithoutSource_userNestedInput;
};
export type usersUncheckedUpdateWithoutRatingsInput = {
    idUser?: Prisma.IntFieldUpdateOperationsInput | number;
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    create_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_update?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role_id?: Prisma.StringFieldUpdateOperationsInput | string;
    status_id?: Prisma.StringFieldUpdateOperationsInput | string;
    refresh_tokens?: Prisma.refresh_tokensUncheckedUpdateManyWithoutUsersNestedInput;
    history_reading?: Prisma.history_readingUncheckedUpdateManyWithoutUsersNestedInput;
    bookmarks?: Prisma.bookmarksUncheckedUpdateManyWithoutUsersNestedInput;
    comments?: Prisma.commentsUncheckedUpdateManyWithoutUsersNestedInput;
    notifications?: Prisma.notificationsUncheckedUpdateManyWithoutUsersNestedInput;
    source_notifications?: Prisma.notificationsUncheckedUpdateManyWithoutSource_userNestedInput;
};
export type usersCreateWithoutCommentsInput = {
    userName: string;
    email: string;
    avatar?: string | null;
    create_at: Date | string;
    last_update: Date | string;
    password: string;
    roles: Prisma.user_rolesCreateNestedOneWithoutUsersInput;
    statuses: Prisma.user_statusCreateNestedOneWithoutUsersInput;
    refresh_tokens?: Prisma.refresh_tokensCreateNestedManyWithoutUsersInput;
    history_reading?: Prisma.history_readingCreateNestedManyWithoutUsersInput;
    bookmarks?: Prisma.bookmarksCreateNestedManyWithoutUsersInput;
    ratings?: Prisma.ratingsCreateNestedManyWithoutUsersInput;
    notifications?: Prisma.notificationsCreateNestedManyWithoutUsersInput;
    source_notifications?: Prisma.notificationsCreateNestedManyWithoutSource_userInput;
};
export type usersUncheckedCreateWithoutCommentsInput = {
    idUser?: number;
    userName: string;
    email: string;
    avatar?: string | null;
    create_at: Date | string;
    last_update: Date | string;
    password: string;
    role_id: string;
    status_id: string;
    refresh_tokens?: Prisma.refresh_tokensUncheckedCreateNestedManyWithoutUsersInput;
    history_reading?: Prisma.history_readingUncheckedCreateNestedManyWithoutUsersInput;
    bookmarks?: Prisma.bookmarksUncheckedCreateNestedManyWithoutUsersInput;
    ratings?: Prisma.ratingsUncheckedCreateNestedManyWithoutUsersInput;
    notifications?: Prisma.notificationsUncheckedCreateNestedManyWithoutUsersInput;
    source_notifications?: Prisma.notificationsUncheckedCreateNestedManyWithoutSource_userInput;
};
export type usersCreateOrConnectWithoutCommentsInput = {
    where: Prisma.usersWhereUniqueInput;
    create: Prisma.XOR<Prisma.usersCreateWithoutCommentsInput, Prisma.usersUncheckedCreateWithoutCommentsInput>;
};
export type usersUpsertWithoutCommentsInput = {
    update: Prisma.XOR<Prisma.usersUpdateWithoutCommentsInput, Prisma.usersUncheckedUpdateWithoutCommentsInput>;
    create: Prisma.XOR<Prisma.usersCreateWithoutCommentsInput, Prisma.usersUncheckedCreateWithoutCommentsInput>;
    where?: Prisma.usersWhereInput;
};
export type usersUpdateToOneWithWhereWithoutCommentsInput = {
    where?: Prisma.usersWhereInput;
    data: Prisma.XOR<Prisma.usersUpdateWithoutCommentsInput, Prisma.usersUncheckedUpdateWithoutCommentsInput>;
};
export type usersUpdateWithoutCommentsInput = {
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    create_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_update?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    roles?: Prisma.user_rolesUpdateOneRequiredWithoutUsersNestedInput;
    statuses?: Prisma.user_statusUpdateOneRequiredWithoutUsersNestedInput;
    refresh_tokens?: Prisma.refresh_tokensUpdateManyWithoutUsersNestedInput;
    history_reading?: Prisma.history_readingUpdateManyWithoutUsersNestedInput;
    bookmarks?: Prisma.bookmarksUpdateManyWithoutUsersNestedInput;
    ratings?: Prisma.ratingsUpdateManyWithoutUsersNestedInput;
    notifications?: Prisma.notificationsUpdateManyWithoutUsersNestedInput;
    source_notifications?: Prisma.notificationsUpdateManyWithoutSource_userNestedInput;
};
export type usersUncheckedUpdateWithoutCommentsInput = {
    idUser?: Prisma.IntFieldUpdateOperationsInput | number;
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    create_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_update?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role_id?: Prisma.StringFieldUpdateOperationsInput | string;
    status_id?: Prisma.StringFieldUpdateOperationsInput | string;
    refresh_tokens?: Prisma.refresh_tokensUncheckedUpdateManyWithoutUsersNestedInput;
    history_reading?: Prisma.history_readingUncheckedUpdateManyWithoutUsersNestedInput;
    bookmarks?: Prisma.bookmarksUncheckedUpdateManyWithoutUsersNestedInput;
    ratings?: Prisma.ratingsUncheckedUpdateManyWithoutUsersNestedInput;
    notifications?: Prisma.notificationsUncheckedUpdateManyWithoutUsersNestedInput;
    source_notifications?: Prisma.notificationsUncheckedUpdateManyWithoutSource_userNestedInput;
};
export type usersCreateWithoutNotificationsInput = {
    userName: string;
    email: string;
    avatar?: string | null;
    create_at: Date | string;
    last_update: Date | string;
    password: string;
    roles: Prisma.user_rolesCreateNestedOneWithoutUsersInput;
    statuses: Prisma.user_statusCreateNestedOneWithoutUsersInput;
    refresh_tokens?: Prisma.refresh_tokensCreateNestedManyWithoutUsersInput;
    history_reading?: Prisma.history_readingCreateNestedManyWithoutUsersInput;
    bookmarks?: Prisma.bookmarksCreateNestedManyWithoutUsersInput;
    ratings?: Prisma.ratingsCreateNestedManyWithoutUsersInput;
    comments?: Prisma.commentsCreateNestedManyWithoutUsersInput;
    source_notifications?: Prisma.notificationsCreateNestedManyWithoutSource_userInput;
};
export type usersUncheckedCreateWithoutNotificationsInput = {
    idUser?: number;
    userName: string;
    email: string;
    avatar?: string | null;
    create_at: Date | string;
    last_update: Date | string;
    password: string;
    role_id: string;
    status_id: string;
    refresh_tokens?: Prisma.refresh_tokensUncheckedCreateNestedManyWithoutUsersInput;
    history_reading?: Prisma.history_readingUncheckedCreateNestedManyWithoutUsersInput;
    bookmarks?: Prisma.bookmarksUncheckedCreateNestedManyWithoutUsersInput;
    ratings?: Prisma.ratingsUncheckedCreateNestedManyWithoutUsersInput;
    comments?: Prisma.commentsUncheckedCreateNestedManyWithoutUsersInput;
    source_notifications?: Prisma.notificationsUncheckedCreateNestedManyWithoutSource_userInput;
};
export type usersCreateOrConnectWithoutNotificationsInput = {
    where: Prisma.usersWhereUniqueInput;
    create: Prisma.XOR<Prisma.usersCreateWithoutNotificationsInput, Prisma.usersUncheckedCreateWithoutNotificationsInput>;
};
export type usersCreateWithoutSource_notificationsInput = {
    userName: string;
    email: string;
    avatar?: string | null;
    create_at: Date | string;
    last_update: Date | string;
    password: string;
    roles: Prisma.user_rolesCreateNestedOneWithoutUsersInput;
    statuses: Prisma.user_statusCreateNestedOneWithoutUsersInput;
    refresh_tokens?: Prisma.refresh_tokensCreateNestedManyWithoutUsersInput;
    history_reading?: Prisma.history_readingCreateNestedManyWithoutUsersInput;
    bookmarks?: Prisma.bookmarksCreateNestedManyWithoutUsersInput;
    ratings?: Prisma.ratingsCreateNestedManyWithoutUsersInput;
    comments?: Prisma.commentsCreateNestedManyWithoutUsersInput;
    notifications?: Prisma.notificationsCreateNestedManyWithoutUsersInput;
};
export type usersUncheckedCreateWithoutSource_notificationsInput = {
    idUser?: number;
    userName: string;
    email: string;
    avatar?: string | null;
    create_at: Date | string;
    last_update: Date | string;
    password: string;
    role_id: string;
    status_id: string;
    refresh_tokens?: Prisma.refresh_tokensUncheckedCreateNestedManyWithoutUsersInput;
    history_reading?: Prisma.history_readingUncheckedCreateNestedManyWithoutUsersInput;
    bookmarks?: Prisma.bookmarksUncheckedCreateNestedManyWithoutUsersInput;
    ratings?: Prisma.ratingsUncheckedCreateNestedManyWithoutUsersInput;
    comments?: Prisma.commentsUncheckedCreateNestedManyWithoutUsersInput;
    notifications?: Prisma.notificationsUncheckedCreateNestedManyWithoutUsersInput;
};
export type usersCreateOrConnectWithoutSource_notificationsInput = {
    where: Prisma.usersWhereUniqueInput;
    create: Prisma.XOR<Prisma.usersCreateWithoutSource_notificationsInput, Prisma.usersUncheckedCreateWithoutSource_notificationsInput>;
};
export type usersUpsertWithoutNotificationsInput = {
    update: Prisma.XOR<Prisma.usersUpdateWithoutNotificationsInput, Prisma.usersUncheckedUpdateWithoutNotificationsInput>;
    create: Prisma.XOR<Prisma.usersCreateWithoutNotificationsInput, Prisma.usersUncheckedCreateWithoutNotificationsInput>;
    where?: Prisma.usersWhereInput;
};
export type usersUpdateToOneWithWhereWithoutNotificationsInput = {
    where?: Prisma.usersWhereInput;
    data: Prisma.XOR<Prisma.usersUpdateWithoutNotificationsInput, Prisma.usersUncheckedUpdateWithoutNotificationsInput>;
};
export type usersUpdateWithoutNotificationsInput = {
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    create_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_update?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    roles?: Prisma.user_rolesUpdateOneRequiredWithoutUsersNestedInput;
    statuses?: Prisma.user_statusUpdateOneRequiredWithoutUsersNestedInput;
    refresh_tokens?: Prisma.refresh_tokensUpdateManyWithoutUsersNestedInput;
    history_reading?: Prisma.history_readingUpdateManyWithoutUsersNestedInput;
    bookmarks?: Prisma.bookmarksUpdateManyWithoutUsersNestedInput;
    ratings?: Prisma.ratingsUpdateManyWithoutUsersNestedInput;
    comments?: Prisma.commentsUpdateManyWithoutUsersNestedInput;
    source_notifications?: Prisma.notificationsUpdateManyWithoutSource_userNestedInput;
};
export type usersUncheckedUpdateWithoutNotificationsInput = {
    idUser?: Prisma.IntFieldUpdateOperationsInput | number;
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    create_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_update?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role_id?: Prisma.StringFieldUpdateOperationsInput | string;
    status_id?: Prisma.StringFieldUpdateOperationsInput | string;
    refresh_tokens?: Prisma.refresh_tokensUncheckedUpdateManyWithoutUsersNestedInput;
    history_reading?: Prisma.history_readingUncheckedUpdateManyWithoutUsersNestedInput;
    bookmarks?: Prisma.bookmarksUncheckedUpdateManyWithoutUsersNestedInput;
    ratings?: Prisma.ratingsUncheckedUpdateManyWithoutUsersNestedInput;
    comments?: Prisma.commentsUncheckedUpdateManyWithoutUsersNestedInput;
    source_notifications?: Prisma.notificationsUncheckedUpdateManyWithoutSource_userNestedInput;
};
export type usersUpsertWithoutSource_notificationsInput = {
    update: Prisma.XOR<Prisma.usersUpdateWithoutSource_notificationsInput, Prisma.usersUncheckedUpdateWithoutSource_notificationsInput>;
    create: Prisma.XOR<Prisma.usersCreateWithoutSource_notificationsInput, Prisma.usersUncheckedCreateWithoutSource_notificationsInput>;
    where?: Prisma.usersWhereInput;
};
export type usersUpdateToOneWithWhereWithoutSource_notificationsInput = {
    where?: Prisma.usersWhereInput;
    data: Prisma.XOR<Prisma.usersUpdateWithoutSource_notificationsInput, Prisma.usersUncheckedUpdateWithoutSource_notificationsInput>;
};
export type usersUpdateWithoutSource_notificationsInput = {
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    create_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_update?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    roles?: Prisma.user_rolesUpdateOneRequiredWithoutUsersNestedInput;
    statuses?: Prisma.user_statusUpdateOneRequiredWithoutUsersNestedInput;
    refresh_tokens?: Prisma.refresh_tokensUpdateManyWithoutUsersNestedInput;
    history_reading?: Prisma.history_readingUpdateManyWithoutUsersNestedInput;
    bookmarks?: Prisma.bookmarksUpdateManyWithoutUsersNestedInput;
    ratings?: Prisma.ratingsUpdateManyWithoutUsersNestedInput;
    comments?: Prisma.commentsUpdateManyWithoutUsersNestedInput;
    notifications?: Prisma.notificationsUpdateManyWithoutUsersNestedInput;
};
export type usersUncheckedUpdateWithoutSource_notificationsInput = {
    idUser?: Prisma.IntFieldUpdateOperationsInput | number;
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    create_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_update?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role_id?: Prisma.StringFieldUpdateOperationsInput | string;
    status_id?: Prisma.StringFieldUpdateOperationsInput | string;
    refresh_tokens?: Prisma.refresh_tokensUncheckedUpdateManyWithoutUsersNestedInput;
    history_reading?: Prisma.history_readingUncheckedUpdateManyWithoutUsersNestedInput;
    bookmarks?: Prisma.bookmarksUncheckedUpdateManyWithoutUsersNestedInput;
    ratings?: Prisma.ratingsUncheckedUpdateManyWithoutUsersNestedInput;
    comments?: Prisma.commentsUncheckedUpdateManyWithoutUsersNestedInput;
    notifications?: Prisma.notificationsUncheckedUpdateManyWithoutUsersNestedInput;
};
export type usersCreateWithoutRolesInput = {
    userName: string;
    email: string;
    avatar?: string | null;
    create_at: Date | string;
    last_update: Date | string;
    password: string;
    statuses: Prisma.user_statusCreateNestedOneWithoutUsersInput;
    refresh_tokens?: Prisma.refresh_tokensCreateNestedManyWithoutUsersInput;
    history_reading?: Prisma.history_readingCreateNestedManyWithoutUsersInput;
    bookmarks?: Prisma.bookmarksCreateNestedManyWithoutUsersInput;
    ratings?: Prisma.ratingsCreateNestedManyWithoutUsersInput;
    comments?: Prisma.commentsCreateNestedManyWithoutUsersInput;
    notifications?: Prisma.notificationsCreateNestedManyWithoutUsersInput;
    source_notifications?: Prisma.notificationsCreateNestedManyWithoutSource_userInput;
};
export type usersUncheckedCreateWithoutRolesInput = {
    idUser?: number;
    userName: string;
    email: string;
    avatar?: string | null;
    create_at: Date | string;
    last_update: Date | string;
    password: string;
    status_id: string;
    refresh_tokens?: Prisma.refresh_tokensUncheckedCreateNestedManyWithoutUsersInput;
    history_reading?: Prisma.history_readingUncheckedCreateNestedManyWithoutUsersInput;
    bookmarks?: Prisma.bookmarksUncheckedCreateNestedManyWithoutUsersInput;
    ratings?: Prisma.ratingsUncheckedCreateNestedManyWithoutUsersInput;
    comments?: Prisma.commentsUncheckedCreateNestedManyWithoutUsersInput;
    notifications?: Prisma.notificationsUncheckedCreateNestedManyWithoutUsersInput;
    source_notifications?: Prisma.notificationsUncheckedCreateNestedManyWithoutSource_userInput;
};
export type usersCreateOrConnectWithoutRolesInput = {
    where: Prisma.usersWhereUniqueInput;
    create: Prisma.XOR<Prisma.usersCreateWithoutRolesInput, Prisma.usersUncheckedCreateWithoutRolesInput>;
};
export type usersCreateManyRolesInputEnvelope = {
    data: Prisma.usersCreateManyRolesInput | Prisma.usersCreateManyRolesInput[];
    skipDuplicates?: boolean;
};
export type usersUpsertWithWhereUniqueWithoutRolesInput = {
    where: Prisma.usersWhereUniqueInput;
    update: Prisma.XOR<Prisma.usersUpdateWithoutRolesInput, Prisma.usersUncheckedUpdateWithoutRolesInput>;
    create: Prisma.XOR<Prisma.usersCreateWithoutRolesInput, Prisma.usersUncheckedCreateWithoutRolesInput>;
};
export type usersUpdateWithWhereUniqueWithoutRolesInput = {
    where: Prisma.usersWhereUniqueInput;
    data: Prisma.XOR<Prisma.usersUpdateWithoutRolesInput, Prisma.usersUncheckedUpdateWithoutRolesInput>;
};
export type usersUpdateManyWithWhereWithoutRolesInput = {
    where: Prisma.usersScalarWhereInput;
    data: Prisma.XOR<Prisma.usersUpdateManyMutationInput, Prisma.usersUncheckedUpdateManyWithoutRolesInput>;
};
export type usersScalarWhereInput = {
    AND?: Prisma.usersScalarWhereInput | Prisma.usersScalarWhereInput[];
    OR?: Prisma.usersScalarWhereInput[];
    NOT?: Prisma.usersScalarWhereInput | Prisma.usersScalarWhereInput[];
    idUser?: Prisma.IntFilter<"users"> | number;
    userName?: Prisma.StringFilter<"users"> | string;
    email?: Prisma.StringFilter<"users"> | string;
    avatar?: Prisma.StringNullableFilter<"users"> | string | null;
    create_at?: Prisma.DateTimeFilter<"users"> | Date | string;
    last_update?: Prisma.DateTimeFilter<"users"> | Date | string;
    password?: Prisma.StringFilter<"users"> | string;
    role_id?: Prisma.StringFilter<"users"> | string;
    status_id?: Prisma.StringFilter<"users"> | string;
};
export type usersCreateWithoutStatusesInput = {
    userName: string;
    email: string;
    avatar?: string | null;
    create_at: Date | string;
    last_update: Date | string;
    password: string;
    roles: Prisma.user_rolesCreateNestedOneWithoutUsersInput;
    refresh_tokens?: Prisma.refresh_tokensCreateNestedManyWithoutUsersInput;
    history_reading?: Prisma.history_readingCreateNestedManyWithoutUsersInput;
    bookmarks?: Prisma.bookmarksCreateNestedManyWithoutUsersInput;
    ratings?: Prisma.ratingsCreateNestedManyWithoutUsersInput;
    comments?: Prisma.commentsCreateNestedManyWithoutUsersInput;
    notifications?: Prisma.notificationsCreateNestedManyWithoutUsersInput;
    source_notifications?: Prisma.notificationsCreateNestedManyWithoutSource_userInput;
};
export type usersUncheckedCreateWithoutStatusesInput = {
    idUser?: number;
    userName: string;
    email: string;
    avatar?: string | null;
    create_at: Date | string;
    last_update: Date | string;
    password: string;
    role_id: string;
    refresh_tokens?: Prisma.refresh_tokensUncheckedCreateNestedManyWithoutUsersInput;
    history_reading?: Prisma.history_readingUncheckedCreateNestedManyWithoutUsersInput;
    bookmarks?: Prisma.bookmarksUncheckedCreateNestedManyWithoutUsersInput;
    ratings?: Prisma.ratingsUncheckedCreateNestedManyWithoutUsersInput;
    comments?: Prisma.commentsUncheckedCreateNestedManyWithoutUsersInput;
    notifications?: Prisma.notificationsUncheckedCreateNestedManyWithoutUsersInput;
    source_notifications?: Prisma.notificationsUncheckedCreateNestedManyWithoutSource_userInput;
};
export type usersCreateOrConnectWithoutStatusesInput = {
    where: Prisma.usersWhereUniqueInput;
    create: Prisma.XOR<Prisma.usersCreateWithoutStatusesInput, Prisma.usersUncheckedCreateWithoutStatusesInput>;
};
export type usersCreateManyStatusesInputEnvelope = {
    data: Prisma.usersCreateManyStatusesInput | Prisma.usersCreateManyStatusesInput[];
    skipDuplicates?: boolean;
};
export type usersUpsertWithWhereUniqueWithoutStatusesInput = {
    where: Prisma.usersWhereUniqueInput;
    update: Prisma.XOR<Prisma.usersUpdateWithoutStatusesInput, Prisma.usersUncheckedUpdateWithoutStatusesInput>;
    create: Prisma.XOR<Prisma.usersCreateWithoutStatusesInput, Prisma.usersUncheckedCreateWithoutStatusesInput>;
};
export type usersUpdateWithWhereUniqueWithoutStatusesInput = {
    where: Prisma.usersWhereUniqueInput;
    data: Prisma.XOR<Prisma.usersUpdateWithoutStatusesInput, Prisma.usersUncheckedUpdateWithoutStatusesInput>;
};
export type usersUpdateManyWithWhereWithoutStatusesInput = {
    where: Prisma.usersScalarWhereInput;
    data: Prisma.XOR<Prisma.usersUpdateManyMutationInput, Prisma.usersUncheckedUpdateManyWithoutStatusesInput>;
};
export type usersCreateManyRolesInput = {
    idUser?: number;
    userName: string;
    email: string;
    avatar?: string | null;
    create_at: Date | string;
    last_update: Date | string;
    password: string;
    status_id: string;
};
export type usersUpdateWithoutRolesInput = {
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    create_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_update?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    statuses?: Prisma.user_statusUpdateOneRequiredWithoutUsersNestedInput;
    refresh_tokens?: Prisma.refresh_tokensUpdateManyWithoutUsersNestedInput;
    history_reading?: Prisma.history_readingUpdateManyWithoutUsersNestedInput;
    bookmarks?: Prisma.bookmarksUpdateManyWithoutUsersNestedInput;
    ratings?: Prisma.ratingsUpdateManyWithoutUsersNestedInput;
    comments?: Prisma.commentsUpdateManyWithoutUsersNestedInput;
    notifications?: Prisma.notificationsUpdateManyWithoutUsersNestedInput;
    source_notifications?: Prisma.notificationsUpdateManyWithoutSource_userNestedInput;
};
export type usersUncheckedUpdateWithoutRolesInput = {
    idUser?: Prisma.IntFieldUpdateOperationsInput | number;
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    create_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_update?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    status_id?: Prisma.StringFieldUpdateOperationsInput | string;
    refresh_tokens?: Prisma.refresh_tokensUncheckedUpdateManyWithoutUsersNestedInput;
    history_reading?: Prisma.history_readingUncheckedUpdateManyWithoutUsersNestedInput;
    bookmarks?: Prisma.bookmarksUncheckedUpdateManyWithoutUsersNestedInput;
    ratings?: Prisma.ratingsUncheckedUpdateManyWithoutUsersNestedInput;
    comments?: Prisma.commentsUncheckedUpdateManyWithoutUsersNestedInput;
    notifications?: Prisma.notificationsUncheckedUpdateManyWithoutUsersNestedInput;
    source_notifications?: Prisma.notificationsUncheckedUpdateManyWithoutSource_userNestedInput;
};
export type usersUncheckedUpdateManyWithoutRolesInput = {
    idUser?: Prisma.IntFieldUpdateOperationsInput | number;
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    create_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_update?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    status_id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type usersCreateManyStatusesInput = {
    idUser?: number;
    userName: string;
    email: string;
    avatar?: string | null;
    create_at: Date | string;
    last_update: Date | string;
    password: string;
    role_id: string;
};
export type usersUpdateWithoutStatusesInput = {
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    create_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_update?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    roles?: Prisma.user_rolesUpdateOneRequiredWithoutUsersNestedInput;
    refresh_tokens?: Prisma.refresh_tokensUpdateManyWithoutUsersNestedInput;
    history_reading?: Prisma.history_readingUpdateManyWithoutUsersNestedInput;
    bookmarks?: Prisma.bookmarksUpdateManyWithoutUsersNestedInput;
    ratings?: Prisma.ratingsUpdateManyWithoutUsersNestedInput;
    comments?: Prisma.commentsUpdateManyWithoutUsersNestedInput;
    notifications?: Prisma.notificationsUpdateManyWithoutUsersNestedInput;
    source_notifications?: Prisma.notificationsUpdateManyWithoutSource_userNestedInput;
};
export type usersUncheckedUpdateWithoutStatusesInput = {
    idUser?: Prisma.IntFieldUpdateOperationsInput | number;
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    create_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_update?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role_id?: Prisma.StringFieldUpdateOperationsInput | string;
    refresh_tokens?: Prisma.refresh_tokensUncheckedUpdateManyWithoutUsersNestedInput;
    history_reading?: Prisma.history_readingUncheckedUpdateManyWithoutUsersNestedInput;
    bookmarks?: Prisma.bookmarksUncheckedUpdateManyWithoutUsersNestedInput;
    ratings?: Prisma.ratingsUncheckedUpdateManyWithoutUsersNestedInput;
    comments?: Prisma.commentsUncheckedUpdateManyWithoutUsersNestedInput;
    notifications?: Prisma.notificationsUncheckedUpdateManyWithoutUsersNestedInput;
    source_notifications?: Prisma.notificationsUncheckedUpdateManyWithoutSource_userNestedInput;
};
export type usersUncheckedUpdateManyWithoutStatusesInput = {
    idUser?: Prisma.IntFieldUpdateOperationsInput | number;
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    create_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_update?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role_id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type UsersCountOutputType = {
    refresh_tokens: number;
    history_reading: number;
    bookmarks: number;
    ratings: number;
    comments: number;
    notifications: number;
    source_notifications: number;
};
export type UsersCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    refresh_tokens?: boolean | UsersCountOutputTypeCountRefresh_tokensArgs;
    history_reading?: boolean | UsersCountOutputTypeCountHistory_readingArgs;
    bookmarks?: boolean | UsersCountOutputTypeCountBookmarksArgs;
    ratings?: boolean | UsersCountOutputTypeCountRatingsArgs;
    comments?: boolean | UsersCountOutputTypeCountCommentsArgs;
    notifications?: boolean | UsersCountOutputTypeCountNotificationsArgs;
    source_notifications?: boolean | UsersCountOutputTypeCountSource_notificationsArgs;
};
export type UsersCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UsersCountOutputTypeSelect<ExtArgs> | null;
};
export type UsersCountOutputTypeCountRefresh_tokensArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.refresh_tokensWhereInput;
};
export type UsersCountOutputTypeCountHistory_readingArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.history_readingWhereInput;
};
export type UsersCountOutputTypeCountBookmarksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.bookmarksWhereInput;
};
export type UsersCountOutputTypeCountRatingsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ratingsWhereInput;
};
export type UsersCountOutputTypeCountCommentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.commentsWhereInput;
};
export type UsersCountOutputTypeCountNotificationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.notificationsWhereInput;
};
export type UsersCountOutputTypeCountSource_notificationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.notificationsWhereInput;
};
export type usersSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    idUser?: boolean;
    userName?: boolean;
    email?: boolean;
    avatar?: boolean;
    create_at?: boolean;
    last_update?: boolean;
    password?: boolean;
    role_id?: boolean;
    status_id?: boolean;
    roles?: boolean | Prisma.user_rolesDefaultArgs<ExtArgs>;
    statuses?: boolean | Prisma.user_statusDefaultArgs<ExtArgs>;
    refresh_tokens?: boolean | Prisma.users$refresh_tokensArgs<ExtArgs>;
    history_reading?: boolean | Prisma.users$history_readingArgs<ExtArgs>;
    bookmarks?: boolean | Prisma.users$bookmarksArgs<ExtArgs>;
    ratings?: boolean | Prisma.users$ratingsArgs<ExtArgs>;
    comments?: boolean | Prisma.users$commentsArgs<ExtArgs>;
    notifications?: boolean | Prisma.users$notificationsArgs<ExtArgs>;
    source_notifications?: boolean | Prisma.users$source_notificationsArgs<ExtArgs>;
    _count?: boolean | Prisma.UsersCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["users"]>;
export type usersSelectScalar = {
    idUser?: boolean;
    userName?: boolean;
    email?: boolean;
    avatar?: boolean;
    create_at?: boolean;
    last_update?: boolean;
    password?: boolean;
    role_id?: boolean;
    status_id?: boolean;
};
export type usersOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"idUser" | "userName" | "email" | "avatar" | "create_at" | "last_update" | "password" | "role_id" | "status_id", ExtArgs["result"]["users"]>;
export type usersInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    roles?: boolean | Prisma.user_rolesDefaultArgs<ExtArgs>;
    statuses?: boolean | Prisma.user_statusDefaultArgs<ExtArgs>;
    refresh_tokens?: boolean | Prisma.users$refresh_tokensArgs<ExtArgs>;
    history_reading?: boolean | Prisma.users$history_readingArgs<ExtArgs>;
    bookmarks?: boolean | Prisma.users$bookmarksArgs<ExtArgs>;
    ratings?: boolean | Prisma.users$ratingsArgs<ExtArgs>;
    comments?: boolean | Prisma.users$commentsArgs<ExtArgs>;
    notifications?: boolean | Prisma.users$notificationsArgs<ExtArgs>;
    source_notifications?: boolean | Prisma.users$source_notificationsArgs<ExtArgs>;
    _count?: boolean | Prisma.UsersCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $usersPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "users";
    objects: {
        roles: Prisma.$user_rolesPayload<ExtArgs>;
        statuses: Prisma.$user_statusPayload<ExtArgs>;
        refresh_tokens: Prisma.$refresh_tokensPayload<ExtArgs>[];
        history_reading: Prisma.$history_readingPayload<ExtArgs>[];
        bookmarks: Prisma.$bookmarksPayload<ExtArgs>[];
        ratings: Prisma.$ratingsPayload<ExtArgs>[];
        comments: Prisma.$commentsPayload<ExtArgs>[];
        notifications: Prisma.$notificationsPayload<ExtArgs>[];
        source_notifications: Prisma.$notificationsPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        idUser: number;
        userName: string;
        email: string;
        avatar: string | null;
        create_at: Date;
        last_update: Date;
        password: string;
        role_id: string;
        status_id: string;
    }, ExtArgs["result"]["users"]>;
    composites: {};
};
export type usersGetPayload<S extends boolean | null | undefined | usersDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$usersPayload, S>;
export type usersCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<usersFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: UsersCountAggregateInputType | true;
};
export interface usersDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['users'];
        meta: {
            name: 'users';
        };
    };
    findUnique<T extends usersFindUniqueArgs>(args: Prisma.SelectSubset<T, usersFindUniqueArgs<ExtArgs>>): Prisma.Prisma__usersClient<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends usersFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, usersFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__usersClient<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends usersFindFirstArgs>(args?: Prisma.SelectSubset<T, usersFindFirstArgs<ExtArgs>>): Prisma.Prisma__usersClient<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends usersFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, usersFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__usersClient<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends usersFindManyArgs>(args?: Prisma.SelectSubset<T, usersFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends usersCreateArgs>(args: Prisma.SelectSubset<T, usersCreateArgs<ExtArgs>>): Prisma.Prisma__usersClient<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends usersCreateManyArgs>(args?: Prisma.SelectSubset<T, usersCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    delete<T extends usersDeleteArgs>(args: Prisma.SelectSubset<T, usersDeleteArgs<ExtArgs>>): Prisma.Prisma__usersClient<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends usersUpdateArgs>(args: Prisma.SelectSubset<T, usersUpdateArgs<ExtArgs>>): Prisma.Prisma__usersClient<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends usersDeleteManyArgs>(args?: Prisma.SelectSubset<T, usersDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends usersUpdateManyArgs>(args: Prisma.SelectSubset<T, usersUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    upsert<T extends usersUpsertArgs>(args: Prisma.SelectSubset<T, usersUpsertArgs<ExtArgs>>): Prisma.Prisma__usersClient<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends usersCountArgs>(args?: Prisma.Subset<T, usersCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], UsersCountAggregateOutputType> : number>;
    aggregate<T extends UsersAggregateArgs>(args: Prisma.Subset<T, UsersAggregateArgs>): Prisma.PrismaPromise<GetUsersAggregateType<T>>;
    groupBy<T extends usersGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: usersGroupByArgs['orderBy'];
    } : {
        orderBy?: usersGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, usersGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUsersGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: usersFieldRefs;
}
export interface Prisma__usersClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    roles<T extends Prisma.user_rolesDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.user_rolesDefaultArgs<ExtArgs>>): Prisma.Prisma__user_rolesClient<runtime.Types.Result.GetResult<Prisma.$user_rolesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    statuses<T extends Prisma.user_statusDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.user_statusDefaultArgs<ExtArgs>>): Prisma.Prisma__user_statusClient<runtime.Types.Result.GetResult<Prisma.$user_statusPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    refresh_tokens<T extends Prisma.users$refresh_tokensArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.users$refresh_tokensArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$refresh_tokensPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    history_reading<T extends Prisma.users$history_readingArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.users$history_readingArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$history_readingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    bookmarks<T extends Prisma.users$bookmarksArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.users$bookmarksArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$bookmarksPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    ratings<T extends Prisma.users$ratingsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.users$ratingsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ratingsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    comments<T extends Prisma.users$commentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.users$commentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    notifications<T extends Prisma.users$notificationsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.users$notificationsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    source_notifications<T extends Prisma.users$source_notificationsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.users$source_notificationsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface usersFieldRefs {
    readonly idUser: Prisma.FieldRef<"users", 'Int'>;
    readonly userName: Prisma.FieldRef<"users", 'String'>;
    readonly email: Prisma.FieldRef<"users", 'String'>;
    readonly avatar: Prisma.FieldRef<"users", 'String'>;
    readonly create_at: Prisma.FieldRef<"users", 'DateTime'>;
    readonly last_update: Prisma.FieldRef<"users", 'DateTime'>;
    readonly password: Prisma.FieldRef<"users", 'String'>;
    readonly role_id: Prisma.FieldRef<"users", 'String'>;
    readonly status_id: Prisma.FieldRef<"users", 'String'>;
}
export type usersFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.usersSelect<ExtArgs> | null;
    omit?: Prisma.usersOmit<ExtArgs> | null;
    include?: Prisma.usersInclude<ExtArgs> | null;
    where: Prisma.usersWhereUniqueInput;
};
export type usersFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.usersSelect<ExtArgs> | null;
    omit?: Prisma.usersOmit<ExtArgs> | null;
    include?: Prisma.usersInclude<ExtArgs> | null;
    where: Prisma.usersWhereUniqueInput;
};
export type usersFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.usersSelect<ExtArgs> | null;
    omit?: Prisma.usersOmit<ExtArgs> | null;
    include?: Prisma.usersInclude<ExtArgs> | null;
    where?: Prisma.usersWhereInput;
    orderBy?: Prisma.usersOrderByWithRelationInput | Prisma.usersOrderByWithRelationInput[];
    cursor?: Prisma.usersWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.UsersScalarFieldEnum | Prisma.UsersScalarFieldEnum[];
};
export type usersFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.usersSelect<ExtArgs> | null;
    omit?: Prisma.usersOmit<ExtArgs> | null;
    include?: Prisma.usersInclude<ExtArgs> | null;
    where?: Prisma.usersWhereInput;
    orderBy?: Prisma.usersOrderByWithRelationInput | Prisma.usersOrderByWithRelationInput[];
    cursor?: Prisma.usersWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.UsersScalarFieldEnum | Prisma.UsersScalarFieldEnum[];
};
export type usersFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.usersSelect<ExtArgs> | null;
    omit?: Prisma.usersOmit<ExtArgs> | null;
    include?: Prisma.usersInclude<ExtArgs> | null;
    where?: Prisma.usersWhereInput;
    orderBy?: Prisma.usersOrderByWithRelationInput | Prisma.usersOrderByWithRelationInput[];
    cursor?: Prisma.usersWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.UsersScalarFieldEnum | Prisma.UsersScalarFieldEnum[];
};
export type usersCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.usersSelect<ExtArgs> | null;
    omit?: Prisma.usersOmit<ExtArgs> | null;
    include?: Prisma.usersInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.usersCreateInput, Prisma.usersUncheckedCreateInput>;
};
export type usersCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.usersCreateManyInput | Prisma.usersCreateManyInput[];
    skipDuplicates?: boolean;
};
export type usersUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.usersSelect<ExtArgs> | null;
    omit?: Prisma.usersOmit<ExtArgs> | null;
    include?: Prisma.usersInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.usersUpdateInput, Prisma.usersUncheckedUpdateInput>;
    where: Prisma.usersWhereUniqueInput;
};
export type usersUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.usersUpdateManyMutationInput, Prisma.usersUncheckedUpdateManyInput>;
    where?: Prisma.usersWhereInput;
    limit?: number;
};
export type usersUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.usersSelect<ExtArgs> | null;
    omit?: Prisma.usersOmit<ExtArgs> | null;
    include?: Prisma.usersInclude<ExtArgs> | null;
    where: Prisma.usersWhereUniqueInput;
    create: Prisma.XOR<Prisma.usersCreateInput, Prisma.usersUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.usersUpdateInput, Prisma.usersUncheckedUpdateInput>;
};
export type usersDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.usersSelect<ExtArgs> | null;
    omit?: Prisma.usersOmit<ExtArgs> | null;
    include?: Prisma.usersInclude<ExtArgs> | null;
    where: Prisma.usersWhereUniqueInput;
};
export type usersDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.usersWhereInput;
    limit?: number;
};
export type users$refresh_tokensArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.refresh_tokensSelect<ExtArgs> | null;
    omit?: Prisma.refresh_tokensOmit<ExtArgs> | null;
    include?: Prisma.refresh_tokensInclude<ExtArgs> | null;
    where?: Prisma.refresh_tokensWhereInput;
    orderBy?: Prisma.refresh_tokensOrderByWithRelationInput | Prisma.refresh_tokensOrderByWithRelationInput[];
    cursor?: Prisma.refresh_tokensWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Refresh_tokensScalarFieldEnum | Prisma.Refresh_tokensScalarFieldEnum[];
};
export type users$history_readingArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.history_readingSelect<ExtArgs> | null;
    omit?: Prisma.history_readingOmit<ExtArgs> | null;
    include?: Prisma.history_readingInclude<ExtArgs> | null;
    where?: Prisma.history_readingWhereInput;
    orderBy?: Prisma.history_readingOrderByWithRelationInput | Prisma.history_readingOrderByWithRelationInput[];
    cursor?: Prisma.history_readingWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.History_readingScalarFieldEnum | Prisma.History_readingScalarFieldEnum[];
};
export type users$bookmarksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.bookmarksSelect<ExtArgs> | null;
    omit?: Prisma.bookmarksOmit<ExtArgs> | null;
    include?: Prisma.bookmarksInclude<ExtArgs> | null;
    where?: Prisma.bookmarksWhereInput;
    orderBy?: Prisma.bookmarksOrderByWithRelationInput | Prisma.bookmarksOrderByWithRelationInput[];
    cursor?: Prisma.bookmarksWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BookmarksScalarFieldEnum | Prisma.BookmarksScalarFieldEnum[];
};
export type users$ratingsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ratingsSelect<ExtArgs> | null;
    omit?: Prisma.ratingsOmit<ExtArgs> | null;
    include?: Prisma.ratingsInclude<ExtArgs> | null;
    where?: Prisma.ratingsWhereInput;
    orderBy?: Prisma.ratingsOrderByWithRelationInput | Prisma.ratingsOrderByWithRelationInput[];
    cursor?: Prisma.ratingsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RatingsScalarFieldEnum | Prisma.RatingsScalarFieldEnum[];
};
export type users$commentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.commentsSelect<ExtArgs> | null;
    omit?: Prisma.commentsOmit<ExtArgs> | null;
    include?: Prisma.commentsInclude<ExtArgs> | null;
    where?: Prisma.commentsWhereInput;
    orderBy?: Prisma.commentsOrderByWithRelationInput | Prisma.commentsOrderByWithRelationInput[];
    cursor?: Prisma.commentsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CommentsScalarFieldEnum | Prisma.CommentsScalarFieldEnum[];
};
export type users$notificationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.notificationsSelect<ExtArgs> | null;
    omit?: Prisma.notificationsOmit<ExtArgs> | null;
    include?: Prisma.notificationsInclude<ExtArgs> | null;
    where?: Prisma.notificationsWhereInput;
    orderBy?: Prisma.notificationsOrderByWithRelationInput | Prisma.notificationsOrderByWithRelationInput[];
    cursor?: Prisma.notificationsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.NotificationsScalarFieldEnum | Prisma.NotificationsScalarFieldEnum[];
};
export type users$source_notificationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.notificationsSelect<ExtArgs> | null;
    omit?: Prisma.notificationsOmit<ExtArgs> | null;
    include?: Prisma.notificationsInclude<ExtArgs> | null;
    where?: Prisma.notificationsWhereInput;
    orderBy?: Prisma.notificationsOrderByWithRelationInput | Prisma.notificationsOrderByWithRelationInput[];
    cursor?: Prisma.notificationsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.NotificationsScalarFieldEnum | Prisma.NotificationsScalarFieldEnum[];
};
export type usersDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.usersSelect<ExtArgs> | null;
    omit?: Prisma.usersOmit<ExtArgs> | null;
    include?: Prisma.usersInclude<ExtArgs> | null;
};
