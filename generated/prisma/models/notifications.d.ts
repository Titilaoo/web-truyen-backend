import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type notificationsModel = runtime.Types.Result.DefaultSelection<Prisma.$notificationsPayload>;
export type AggregateNotifications = {
    _count: NotificationsCountAggregateOutputType | null;
    _avg: NotificationsAvgAggregateOutputType | null;
    _sum: NotificationsSumAggregateOutputType | null;
    _min: NotificationsMinAggregateOutputType | null;
    _max: NotificationsMaxAggregateOutputType | null;
};
export type NotificationsAvgAggregateOutputType = {
    user_id: number | null;
    source_user_id: number | null;
};
export type NotificationsSumAggregateOutputType = {
    user_id: number | null;
    source_user_id: number | null;
};
export type NotificationsMinAggregateOutputType = {
    id: string | null;
    user_id: number | null;
    source_user_id: number | null;
    type: $Enums.notifications_type | null;
    title: string | null;
    message: string | null;
    is_read: boolean | null;
    created_at: Date | null;
    related_id: string | null;
    story_id: string | null;
    chapter_id: string | null;
    comment_id: string | null;
};
export type NotificationsMaxAggregateOutputType = {
    id: string | null;
    user_id: number | null;
    source_user_id: number | null;
    type: $Enums.notifications_type | null;
    title: string | null;
    message: string | null;
    is_read: boolean | null;
    created_at: Date | null;
    related_id: string | null;
    story_id: string | null;
    chapter_id: string | null;
    comment_id: string | null;
};
export type NotificationsCountAggregateOutputType = {
    id: number;
    user_id: number;
    source_user_id: number;
    type: number;
    title: number;
    message: number;
    is_read: number;
    created_at: number;
    related_id: number;
    story_id: number;
    chapter_id: number;
    comment_id: number;
    _all: number;
};
export type NotificationsAvgAggregateInputType = {
    user_id?: true;
    source_user_id?: true;
};
export type NotificationsSumAggregateInputType = {
    user_id?: true;
    source_user_id?: true;
};
export type NotificationsMinAggregateInputType = {
    id?: true;
    user_id?: true;
    source_user_id?: true;
    type?: true;
    title?: true;
    message?: true;
    is_read?: true;
    created_at?: true;
    related_id?: true;
    story_id?: true;
    chapter_id?: true;
    comment_id?: true;
};
export type NotificationsMaxAggregateInputType = {
    id?: true;
    user_id?: true;
    source_user_id?: true;
    type?: true;
    title?: true;
    message?: true;
    is_read?: true;
    created_at?: true;
    related_id?: true;
    story_id?: true;
    chapter_id?: true;
    comment_id?: true;
};
export type NotificationsCountAggregateInputType = {
    id?: true;
    user_id?: true;
    source_user_id?: true;
    type?: true;
    title?: true;
    message?: true;
    is_read?: true;
    created_at?: true;
    related_id?: true;
    story_id?: true;
    chapter_id?: true;
    comment_id?: true;
    _all?: true;
};
export type NotificationsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.notificationsWhereInput;
    orderBy?: Prisma.notificationsOrderByWithRelationInput | Prisma.notificationsOrderByWithRelationInput[];
    cursor?: Prisma.notificationsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | NotificationsCountAggregateInputType;
    _avg?: NotificationsAvgAggregateInputType;
    _sum?: NotificationsSumAggregateInputType;
    _min?: NotificationsMinAggregateInputType;
    _max?: NotificationsMaxAggregateInputType;
};
export type GetNotificationsAggregateType<T extends NotificationsAggregateArgs> = {
    [P in keyof T & keyof AggregateNotifications]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateNotifications[P]> : Prisma.GetScalarType<T[P], AggregateNotifications[P]>;
};
export type notificationsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.notificationsWhereInput;
    orderBy?: Prisma.notificationsOrderByWithAggregationInput | Prisma.notificationsOrderByWithAggregationInput[];
    by: Prisma.NotificationsScalarFieldEnum[] | Prisma.NotificationsScalarFieldEnum;
    having?: Prisma.notificationsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: NotificationsCountAggregateInputType | true;
    _avg?: NotificationsAvgAggregateInputType;
    _sum?: NotificationsSumAggregateInputType;
    _min?: NotificationsMinAggregateInputType;
    _max?: NotificationsMaxAggregateInputType;
};
export type NotificationsGroupByOutputType = {
    id: string;
    user_id: number;
    source_user_id: number | null;
    type: $Enums.notifications_type;
    title: string;
    message: string;
    is_read: boolean;
    created_at: Date;
    related_id: string | null;
    story_id: string | null;
    chapter_id: string | null;
    comment_id: string | null;
    _count: NotificationsCountAggregateOutputType | null;
    _avg: NotificationsAvgAggregateOutputType | null;
    _sum: NotificationsSumAggregateOutputType | null;
    _min: NotificationsMinAggregateOutputType | null;
    _max: NotificationsMaxAggregateOutputType | null;
};
export type GetNotificationsGroupByPayload<T extends notificationsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<NotificationsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof NotificationsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], NotificationsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], NotificationsGroupByOutputType[P]>;
}>>;
export type notificationsWhereInput = {
    AND?: Prisma.notificationsWhereInput | Prisma.notificationsWhereInput[];
    OR?: Prisma.notificationsWhereInput[];
    NOT?: Prisma.notificationsWhereInput | Prisma.notificationsWhereInput[];
    id?: Prisma.StringFilter<"notifications"> | string;
    user_id?: Prisma.IntFilter<"notifications"> | number;
    source_user_id?: Prisma.IntNullableFilter<"notifications"> | number | null;
    type?: Prisma.Enumnotifications_typeFilter<"notifications"> | $Enums.notifications_type;
    title?: Prisma.StringFilter<"notifications"> | string;
    message?: Prisma.StringFilter<"notifications"> | string;
    is_read?: Prisma.BoolFilter<"notifications"> | boolean;
    created_at?: Prisma.DateTimeFilter<"notifications"> | Date | string;
    related_id?: Prisma.StringNullableFilter<"notifications"> | string | null;
    story_id?: Prisma.StringNullableFilter<"notifications"> | string | null;
    chapter_id?: Prisma.StringNullableFilter<"notifications"> | string | null;
    comment_id?: Prisma.StringNullableFilter<"notifications"> | string | null;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
    source_user?: Prisma.XOR<Prisma.UsersNullableScalarRelationFilter, Prisma.usersWhereInput> | null;
    stories?: Prisma.XOR<Prisma.StoriesNullableScalarRelationFilter, Prisma.storiesWhereInput> | null;
    chapters?: Prisma.XOR<Prisma.ChaptersNullableScalarRelationFilter, Prisma.chaptersWhereInput> | null;
    comments?: Prisma.XOR<Prisma.CommentsNullableScalarRelationFilter, Prisma.commentsWhereInput> | null;
};
export type notificationsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    source_user_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    type?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    message?: Prisma.SortOrder;
    is_read?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    related_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    story_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    chapter_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    comment_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    users?: Prisma.usersOrderByWithRelationInput;
    source_user?: Prisma.usersOrderByWithRelationInput;
    stories?: Prisma.storiesOrderByWithRelationInput;
    chapters?: Prisma.chaptersOrderByWithRelationInput;
    comments?: Prisma.commentsOrderByWithRelationInput;
    _relevance?: Prisma.notificationsOrderByRelevanceInput;
};
export type notificationsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.notificationsWhereInput | Prisma.notificationsWhereInput[];
    OR?: Prisma.notificationsWhereInput[];
    NOT?: Prisma.notificationsWhereInput | Prisma.notificationsWhereInput[];
    user_id?: Prisma.IntFilter<"notifications"> | number;
    source_user_id?: Prisma.IntNullableFilter<"notifications"> | number | null;
    type?: Prisma.Enumnotifications_typeFilter<"notifications"> | $Enums.notifications_type;
    title?: Prisma.StringFilter<"notifications"> | string;
    message?: Prisma.StringFilter<"notifications"> | string;
    is_read?: Prisma.BoolFilter<"notifications"> | boolean;
    created_at?: Prisma.DateTimeFilter<"notifications"> | Date | string;
    related_id?: Prisma.StringNullableFilter<"notifications"> | string | null;
    story_id?: Prisma.StringNullableFilter<"notifications"> | string | null;
    chapter_id?: Prisma.StringNullableFilter<"notifications"> | string | null;
    comment_id?: Prisma.StringNullableFilter<"notifications"> | string | null;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
    source_user?: Prisma.XOR<Prisma.UsersNullableScalarRelationFilter, Prisma.usersWhereInput> | null;
    stories?: Prisma.XOR<Prisma.StoriesNullableScalarRelationFilter, Prisma.storiesWhereInput> | null;
    chapters?: Prisma.XOR<Prisma.ChaptersNullableScalarRelationFilter, Prisma.chaptersWhereInput> | null;
    comments?: Prisma.XOR<Prisma.CommentsNullableScalarRelationFilter, Prisma.commentsWhereInput> | null;
}, "id">;
export type notificationsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    source_user_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    type?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    message?: Prisma.SortOrder;
    is_read?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    related_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    story_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    chapter_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    comment_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.notificationsCountOrderByAggregateInput;
    _avg?: Prisma.notificationsAvgOrderByAggregateInput;
    _max?: Prisma.notificationsMaxOrderByAggregateInput;
    _min?: Prisma.notificationsMinOrderByAggregateInput;
    _sum?: Prisma.notificationsSumOrderByAggregateInput;
};
export type notificationsScalarWhereWithAggregatesInput = {
    AND?: Prisma.notificationsScalarWhereWithAggregatesInput | Prisma.notificationsScalarWhereWithAggregatesInput[];
    OR?: Prisma.notificationsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.notificationsScalarWhereWithAggregatesInput | Prisma.notificationsScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"notifications"> | string;
    user_id?: Prisma.IntWithAggregatesFilter<"notifications"> | number;
    source_user_id?: Prisma.IntNullableWithAggregatesFilter<"notifications"> | number | null;
    type?: Prisma.Enumnotifications_typeWithAggregatesFilter<"notifications"> | $Enums.notifications_type;
    title?: Prisma.StringWithAggregatesFilter<"notifications"> | string;
    message?: Prisma.StringWithAggregatesFilter<"notifications"> | string;
    is_read?: Prisma.BoolWithAggregatesFilter<"notifications"> | boolean;
    created_at?: Prisma.DateTimeWithAggregatesFilter<"notifications"> | Date | string;
    related_id?: Prisma.StringNullableWithAggregatesFilter<"notifications"> | string | null;
    story_id?: Prisma.StringNullableWithAggregatesFilter<"notifications"> | string | null;
    chapter_id?: Prisma.StringNullableWithAggregatesFilter<"notifications"> | string | null;
    comment_id?: Prisma.StringNullableWithAggregatesFilter<"notifications"> | string | null;
};
export type notificationsCreateInput = {
    id: string;
    type: $Enums.notifications_type;
    title: string;
    message: string;
    is_read?: boolean;
    created_at?: Date | string;
    related_id?: string | null;
    users: Prisma.usersCreateNestedOneWithoutNotificationsInput;
    source_user?: Prisma.usersCreateNestedOneWithoutSource_notificationsInput;
    stories?: Prisma.storiesCreateNestedOneWithoutNotificationsInput;
    chapters?: Prisma.chaptersCreateNestedOneWithoutNotificationsInput;
    comments?: Prisma.commentsCreateNestedOneWithoutNotificationsInput;
};
export type notificationsUncheckedCreateInput = {
    id: string;
    user_id: number;
    source_user_id?: number | null;
    type: $Enums.notifications_type;
    title: string;
    message: string;
    is_read?: boolean;
    created_at?: Date | string;
    related_id?: string | null;
    story_id?: string | null;
    chapter_id?: string | null;
    comment_id?: string | null;
};
export type notificationsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    message?: Prisma.StringFieldUpdateOperationsInput | string;
    is_read?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    related_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    users?: Prisma.usersUpdateOneRequiredWithoutNotificationsNestedInput;
    source_user?: Prisma.usersUpdateOneWithoutSource_notificationsNestedInput;
    stories?: Prisma.storiesUpdateOneWithoutNotificationsNestedInput;
    chapters?: Prisma.chaptersUpdateOneWithoutNotificationsNestedInput;
    comments?: Prisma.commentsUpdateOneWithoutNotificationsNestedInput;
};
export type notificationsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.IntFieldUpdateOperationsInput | number;
    source_user_id?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    type?: Prisma.Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    message?: Prisma.StringFieldUpdateOperationsInput | string;
    is_read?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    related_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    story_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    chapter_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    comment_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type notificationsCreateManyInput = {
    id: string;
    user_id: number;
    source_user_id?: number | null;
    type: $Enums.notifications_type;
    title: string;
    message: string;
    is_read?: boolean;
    created_at?: Date | string;
    related_id?: string | null;
    story_id?: string | null;
    chapter_id?: string | null;
    comment_id?: string | null;
};
export type notificationsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    message?: Prisma.StringFieldUpdateOperationsInput | string;
    is_read?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    related_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type notificationsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.IntFieldUpdateOperationsInput | number;
    source_user_id?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    type?: Prisma.Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    message?: Prisma.StringFieldUpdateOperationsInput | string;
    is_read?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    related_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    story_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    chapter_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    comment_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type NotificationsListRelationFilter = {
    every?: Prisma.notificationsWhereInput;
    some?: Prisma.notificationsWhereInput;
    none?: Prisma.notificationsWhereInput;
};
export type notificationsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type notificationsOrderByRelevanceInput = {
    fields: Prisma.notificationsOrderByRelevanceFieldEnum | Prisma.notificationsOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type notificationsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    source_user_id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    message?: Prisma.SortOrder;
    is_read?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    related_id?: Prisma.SortOrder;
    story_id?: Prisma.SortOrder;
    chapter_id?: Prisma.SortOrder;
    comment_id?: Prisma.SortOrder;
};
export type notificationsAvgOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
    source_user_id?: Prisma.SortOrder;
};
export type notificationsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    source_user_id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    message?: Prisma.SortOrder;
    is_read?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    related_id?: Prisma.SortOrder;
    story_id?: Prisma.SortOrder;
    chapter_id?: Prisma.SortOrder;
    comment_id?: Prisma.SortOrder;
};
export type notificationsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    source_user_id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    message?: Prisma.SortOrder;
    is_read?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    related_id?: Prisma.SortOrder;
    story_id?: Prisma.SortOrder;
    chapter_id?: Prisma.SortOrder;
    comment_id?: Prisma.SortOrder;
};
export type notificationsSumOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
    source_user_id?: Prisma.SortOrder;
};
export type notificationsCreateNestedManyWithoutChaptersInput = {
    create?: Prisma.XOR<Prisma.notificationsCreateWithoutChaptersInput, Prisma.notificationsUncheckedCreateWithoutChaptersInput> | Prisma.notificationsCreateWithoutChaptersInput[] | Prisma.notificationsUncheckedCreateWithoutChaptersInput[];
    connectOrCreate?: Prisma.notificationsCreateOrConnectWithoutChaptersInput | Prisma.notificationsCreateOrConnectWithoutChaptersInput[];
    createMany?: Prisma.notificationsCreateManyChaptersInputEnvelope;
    connect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
};
export type notificationsUncheckedCreateNestedManyWithoutChaptersInput = {
    create?: Prisma.XOR<Prisma.notificationsCreateWithoutChaptersInput, Prisma.notificationsUncheckedCreateWithoutChaptersInput> | Prisma.notificationsCreateWithoutChaptersInput[] | Prisma.notificationsUncheckedCreateWithoutChaptersInput[];
    connectOrCreate?: Prisma.notificationsCreateOrConnectWithoutChaptersInput | Prisma.notificationsCreateOrConnectWithoutChaptersInput[];
    createMany?: Prisma.notificationsCreateManyChaptersInputEnvelope;
    connect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
};
export type notificationsUpdateManyWithoutChaptersNestedInput = {
    create?: Prisma.XOR<Prisma.notificationsCreateWithoutChaptersInput, Prisma.notificationsUncheckedCreateWithoutChaptersInput> | Prisma.notificationsCreateWithoutChaptersInput[] | Prisma.notificationsUncheckedCreateWithoutChaptersInput[];
    connectOrCreate?: Prisma.notificationsCreateOrConnectWithoutChaptersInput | Prisma.notificationsCreateOrConnectWithoutChaptersInput[];
    upsert?: Prisma.notificationsUpsertWithWhereUniqueWithoutChaptersInput | Prisma.notificationsUpsertWithWhereUniqueWithoutChaptersInput[];
    createMany?: Prisma.notificationsCreateManyChaptersInputEnvelope;
    set?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    disconnect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    delete?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    connect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    update?: Prisma.notificationsUpdateWithWhereUniqueWithoutChaptersInput | Prisma.notificationsUpdateWithWhereUniqueWithoutChaptersInput[];
    updateMany?: Prisma.notificationsUpdateManyWithWhereWithoutChaptersInput | Prisma.notificationsUpdateManyWithWhereWithoutChaptersInput[];
    deleteMany?: Prisma.notificationsScalarWhereInput | Prisma.notificationsScalarWhereInput[];
};
export type notificationsUncheckedUpdateManyWithoutChaptersNestedInput = {
    create?: Prisma.XOR<Prisma.notificationsCreateWithoutChaptersInput, Prisma.notificationsUncheckedCreateWithoutChaptersInput> | Prisma.notificationsCreateWithoutChaptersInput[] | Prisma.notificationsUncheckedCreateWithoutChaptersInput[];
    connectOrCreate?: Prisma.notificationsCreateOrConnectWithoutChaptersInput | Prisma.notificationsCreateOrConnectWithoutChaptersInput[];
    upsert?: Prisma.notificationsUpsertWithWhereUniqueWithoutChaptersInput | Prisma.notificationsUpsertWithWhereUniqueWithoutChaptersInput[];
    createMany?: Prisma.notificationsCreateManyChaptersInputEnvelope;
    set?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    disconnect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    delete?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    connect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    update?: Prisma.notificationsUpdateWithWhereUniqueWithoutChaptersInput | Prisma.notificationsUpdateWithWhereUniqueWithoutChaptersInput[];
    updateMany?: Prisma.notificationsUpdateManyWithWhereWithoutChaptersInput | Prisma.notificationsUpdateManyWithWhereWithoutChaptersInput[];
    deleteMany?: Prisma.notificationsScalarWhereInput | Prisma.notificationsScalarWhereInput[];
};
export type notificationsCreateNestedManyWithoutStoriesInput = {
    create?: Prisma.XOR<Prisma.notificationsCreateWithoutStoriesInput, Prisma.notificationsUncheckedCreateWithoutStoriesInput> | Prisma.notificationsCreateWithoutStoriesInput[] | Prisma.notificationsUncheckedCreateWithoutStoriesInput[];
    connectOrCreate?: Prisma.notificationsCreateOrConnectWithoutStoriesInput | Prisma.notificationsCreateOrConnectWithoutStoriesInput[];
    createMany?: Prisma.notificationsCreateManyStoriesInputEnvelope;
    connect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
};
export type notificationsUncheckedCreateNestedManyWithoutStoriesInput = {
    create?: Prisma.XOR<Prisma.notificationsCreateWithoutStoriesInput, Prisma.notificationsUncheckedCreateWithoutStoriesInput> | Prisma.notificationsCreateWithoutStoriesInput[] | Prisma.notificationsUncheckedCreateWithoutStoriesInput[];
    connectOrCreate?: Prisma.notificationsCreateOrConnectWithoutStoriesInput | Prisma.notificationsCreateOrConnectWithoutStoriesInput[];
    createMany?: Prisma.notificationsCreateManyStoriesInputEnvelope;
    connect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
};
export type notificationsUpdateManyWithoutStoriesNestedInput = {
    create?: Prisma.XOR<Prisma.notificationsCreateWithoutStoriesInput, Prisma.notificationsUncheckedCreateWithoutStoriesInput> | Prisma.notificationsCreateWithoutStoriesInput[] | Prisma.notificationsUncheckedCreateWithoutStoriesInput[];
    connectOrCreate?: Prisma.notificationsCreateOrConnectWithoutStoriesInput | Prisma.notificationsCreateOrConnectWithoutStoriesInput[];
    upsert?: Prisma.notificationsUpsertWithWhereUniqueWithoutStoriesInput | Prisma.notificationsUpsertWithWhereUniqueWithoutStoriesInput[];
    createMany?: Prisma.notificationsCreateManyStoriesInputEnvelope;
    set?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    disconnect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    delete?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    connect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    update?: Prisma.notificationsUpdateWithWhereUniqueWithoutStoriesInput | Prisma.notificationsUpdateWithWhereUniqueWithoutStoriesInput[];
    updateMany?: Prisma.notificationsUpdateManyWithWhereWithoutStoriesInput | Prisma.notificationsUpdateManyWithWhereWithoutStoriesInput[];
    deleteMany?: Prisma.notificationsScalarWhereInput | Prisma.notificationsScalarWhereInput[];
};
export type notificationsUncheckedUpdateManyWithoutStoriesNestedInput = {
    create?: Prisma.XOR<Prisma.notificationsCreateWithoutStoriesInput, Prisma.notificationsUncheckedCreateWithoutStoriesInput> | Prisma.notificationsCreateWithoutStoriesInput[] | Prisma.notificationsUncheckedCreateWithoutStoriesInput[];
    connectOrCreate?: Prisma.notificationsCreateOrConnectWithoutStoriesInput | Prisma.notificationsCreateOrConnectWithoutStoriesInput[];
    upsert?: Prisma.notificationsUpsertWithWhereUniqueWithoutStoriesInput | Prisma.notificationsUpsertWithWhereUniqueWithoutStoriesInput[];
    createMany?: Prisma.notificationsCreateManyStoriesInputEnvelope;
    set?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    disconnect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    delete?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    connect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    update?: Prisma.notificationsUpdateWithWhereUniqueWithoutStoriesInput | Prisma.notificationsUpdateWithWhereUniqueWithoutStoriesInput[];
    updateMany?: Prisma.notificationsUpdateManyWithWhereWithoutStoriesInput | Prisma.notificationsUpdateManyWithWhereWithoutStoriesInput[];
    deleteMany?: Prisma.notificationsScalarWhereInput | Prisma.notificationsScalarWhereInput[];
};
export type notificationsCreateNestedManyWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.notificationsCreateWithoutUsersInput, Prisma.notificationsUncheckedCreateWithoutUsersInput> | Prisma.notificationsCreateWithoutUsersInput[] | Prisma.notificationsUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.notificationsCreateOrConnectWithoutUsersInput | Prisma.notificationsCreateOrConnectWithoutUsersInput[];
    createMany?: Prisma.notificationsCreateManyUsersInputEnvelope;
    connect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
};
export type notificationsCreateNestedManyWithoutSource_userInput = {
    create?: Prisma.XOR<Prisma.notificationsCreateWithoutSource_userInput, Prisma.notificationsUncheckedCreateWithoutSource_userInput> | Prisma.notificationsCreateWithoutSource_userInput[] | Prisma.notificationsUncheckedCreateWithoutSource_userInput[];
    connectOrCreate?: Prisma.notificationsCreateOrConnectWithoutSource_userInput | Prisma.notificationsCreateOrConnectWithoutSource_userInput[];
    createMany?: Prisma.notificationsCreateManySource_userInputEnvelope;
    connect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
};
export type notificationsUncheckedCreateNestedManyWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.notificationsCreateWithoutUsersInput, Prisma.notificationsUncheckedCreateWithoutUsersInput> | Prisma.notificationsCreateWithoutUsersInput[] | Prisma.notificationsUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.notificationsCreateOrConnectWithoutUsersInput | Prisma.notificationsCreateOrConnectWithoutUsersInput[];
    createMany?: Prisma.notificationsCreateManyUsersInputEnvelope;
    connect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
};
export type notificationsUncheckedCreateNestedManyWithoutSource_userInput = {
    create?: Prisma.XOR<Prisma.notificationsCreateWithoutSource_userInput, Prisma.notificationsUncheckedCreateWithoutSource_userInput> | Prisma.notificationsCreateWithoutSource_userInput[] | Prisma.notificationsUncheckedCreateWithoutSource_userInput[];
    connectOrCreate?: Prisma.notificationsCreateOrConnectWithoutSource_userInput | Prisma.notificationsCreateOrConnectWithoutSource_userInput[];
    createMany?: Prisma.notificationsCreateManySource_userInputEnvelope;
    connect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
};
export type notificationsUpdateManyWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.notificationsCreateWithoutUsersInput, Prisma.notificationsUncheckedCreateWithoutUsersInput> | Prisma.notificationsCreateWithoutUsersInput[] | Prisma.notificationsUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.notificationsCreateOrConnectWithoutUsersInput | Prisma.notificationsCreateOrConnectWithoutUsersInput[];
    upsert?: Prisma.notificationsUpsertWithWhereUniqueWithoutUsersInput | Prisma.notificationsUpsertWithWhereUniqueWithoutUsersInput[];
    createMany?: Prisma.notificationsCreateManyUsersInputEnvelope;
    set?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    disconnect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    delete?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    connect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    update?: Prisma.notificationsUpdateWithWhereUniqueWithoutUsersInput | Prisma.notificationsUpdateWithWhereUniqueWithoutUsersInput[];
    updateMany?: Prisma.notificationsUpdateManyWithWhereWithoutUsersInput | Prisma.notificationsUpdateManyWithWhereWithoutUsersInput[];
    deleteMany?: Prisma.notificationsScalarWhereInput | Prisma.notificationsScalarWhereInput[];
};
export type notificationsUpdateManyWithoutSource_userNestedInput = {
    create?: Prisma.XOR<Prisma.notificationsCreateWithoutSource_userInput, Prisma.notificationsUncheckedCreateWithoutSource_userInput> | Prisma.notificationsCreateWithoutSource_userInput[] | Prisma.notificationsUncheckedCreateWithoutSource_userInput[];
    connectOrCreate?: Prisma.notificationsCreateOrConnectWithoutSource_userInput | Prisma.notificationsCreateOrConnectWithoutSource_userInput[];
    upsert?: Prisma.notificationsUpsertWithWhereUniqueWithoutSource_userInput | Prisma.notificationsUpsertWithWhereUniqueWithoutSource_userInput[];
    createMany?: Prisma.notificationsCreateManySource_userInputEnvelope;
    set?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    disconnect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    delete?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    connect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    update?: Prisma.notificationsUpdateWithWhereUniqueWithoutSource_userInput | Prisma.notificationsUpdateWithWhereUniqueWithoutSource_userInput[];
    updateMany?: Prisma.notificationsUpdateManyWithWhereWithoutSource_userInput | Prisma.notificationsUpdateManyWithWhereWithoutSource_userInput[];
    deleteMany?: Prisma.notificationsScalarWhereInput | Prisma.notificationsScalarWhereInput[];
};
export type notificationsUncheckedUpdateManyWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.notificationsCreateWithoutUsersInput, Prisma.notificationsUncheckedCreateWithoutUsersInput> | Prisma.notificationsCreateWithoutUsersInput[] | Prisma.notificationsUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.notificationsCreateOrConnectWithoutUsersInput | Prisma.notificationsCreateOrConnectWithoutUsersInput[];
    upsert?: Prisma.notificationsUpsertWithWhereUniqueWithoutUsersInput | Prisma.notificationsUpsertWithWhereUniqueWithoutUsersInput[];
    createMany?: Prisma.notificationsCreateManyUsersInputEnvelope;
    set?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    disconnect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    delete?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    connect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    update?: Prisma.notificationsUpdateWithWhereUniqueWithoutUsersInput | Prisma.notificationsUpdateWithWhereUniqueWithoutUsersInput[];
    updateMany?: Prisma.notificationsUpdateManyWithWhereWithoutUsersInput | Prisma.notificationsUpdateManyWithWhereWithoutUsersInput[];
    deleteMany?: Prisma.notificationsScalarWhereInput | Prisma.notificationsScalarWhereInput[];
};
export type notificationsUncheckedUpdateManyWithoutSource_userNestedInput = {
    create?: Prisma.XOR<Prisma.notificationsCreateWithoutSource_userInput, Prisma.notificationsUncheckedCreateWithoutSource_userInput> | Prisma.notificationsCreateWithoutSource_userInput[] | Prisma.notificationsUncheckedCreateWithoutSource_userInput[];
    connectOrCreate?: Prisma.notificationsCreateOrConnectWithoutSource_userInput | Prisma.notificationsCreateOrConnectWithoutSource_userInput[];
    upsert?: Prisma.notificationsUpsertWithWhereUniqueWithoutSource_userInput | Prisma.notificationsUpsertWithWhereUniqueWithoutSource_userInput[];
    createMany?: Prisma.notificationsCreateManySource_userInputEnvelope;
    set?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    disconnect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    delete?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    connect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    update?: Prisma.notificationsUpdateWithWhereUniqueWithoutSource_userInput | Prisma.notificationsUpdateWithWhereUniqueWithoutSource_userInput[];
    updateMany?: Prisma.notificationsUpdateManyWithWhereWithoutSource_userInput | Prisma.notificationsUpdateManyWithWhereWithoutSource_userInput[];
    deleteMany?: Prisma.notificationsScalarWhereInput | Prisma.notificationsScalarWhereInput[];
};
export type notificationsCreateNestedManyWithoutCommentsInput = {
    create?: Prisma.XOR<Prisma.notificationsCreateWithoutCommentsInput, Prisma.notificationsUncheckedCreateWithoutCommentsInput> | Prisma.notificationsCreateWithoutCommentsInput[] | Prisma.notificationsUncheckedCreateWithoutCommentsInput[];
    connectOrCreate?: Prisma.notificationsCreateOrConnectWithoutCommentsInput | Prisma.notificationsCreateOrConnectWithoutCommentsInput[];
    createMany?: Prisma.notificationsCreateManyCommentsInputEnvelope;
    connect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
};
export type notificationsUncheckedCreateNestedManyWithoutCommentsInput = {
    create?: Prisma.XOR<Prisma.notificationsCreateWithoutCommentsInput, Prisma.notificationsUncheckedCreateWithoutCommentsInput> | Prisma.notificationsCreateWithoutCommentsInput[] | Prisma.notificationsUncheckedCreateWithoutCommentsInput[];
    connectOrCreate?: Prisma.notificationsCreateOrConnectWithoutCommentsInput | Prisma.notificationsCreateOrConnectWithoutCommentsInput[];
    createMany?: Prisma.notificationsCreateManyCommentsInputEnvelope;
    connect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
};
export type notificationsUpdateManyWithoutCommentsNestedInput = {
    create?: Prisma.XOR<Prisma.notificationsCreateWithoutCommentsInput, Prisma.notificationsUncheckedCreateWithoutCommentsInput> | Prisma.notificationsCreateWithoutCommentsInput[] | Prisma.notificationsUncheckedCreateWithoutCommentsInput[];
    connectOrCreate?: Prisma.notificationsCreateOrConnectWithoutCommentsInput | Prisma.notificationsCreateOrConnectWithoutCommentsInput[];
    upsert?: Prisma.notificationsUpsertWithWhereUniqueWithoutCommentsInput | Prisma.notificationsUpsertWithWhereUniqueWithoutCommentsInput[];
    createMany?: Prisma.notificationsCreateManyCommentsInputEnvelope;
    set?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    disconnect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    delete?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    connect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    update?: Prisma.notificationsUpdateWithWhereUniqueWithoutCommentsInput | Prisma.notificationsUpdateWithWhereUniqueWithoutCommentsInput[];
    updateMany?: Prisma.notificationsUpdateManyWithWhereWithoutCommentsInput | Prisma.notificationsUpdateManyWithWhereWithoutCommentsInput[];
    deleteMany?: Prisma.notificationsScalarWhereInput | Prisma.notificationsScalarWhereInput[];
};
export type notificationsUncheckedUpdateManyWithoutCommentsNestedInput = {
    create?: Prisma.XOR<Prisma.notificationsCreateWithoutCommentsInput, Prisma.notificationsUncheckedCreateWithoutCommentsInput> | Prisma.notificationsCreateWithoutCommentsInput[] | Prisma.notificationsUncheckedCreateWithoutCommentsInput[];
    connectOrCreate?: Prisma.notificationsCreateOrConnectWithoutCommentsInput | Prisma.notificationsCreateOrConnectWithoutCommentsInput[];
    upsert?: Prisma.notificationsUpsertWithWhereUniqueWithoutCommentsInput | Prisma.notificationsUpsertWithWhereUniqueWithoutCommentsInput[];
    createMany?: Prisma.notificationsCreateManyCommentsInputEnvelope;
    set?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    disconnect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    delete?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    connect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    update?: Prisma.notificationsUpdateWithWhereUniqueWithoutCommentsInput | Prisma.notificationsUpdateWithWhereUniqueWithoutCommentsInput[];
    updateMany?: Prisma.notificationsUpdateManyWithWhereWithoutCommentsInput | Prisma.notificationsUpdateManyWithWhereWithoutCommentsInput[];
    deleteMany?: Prisma.notificationsScalarWhereInput | Prisma.notificationsScalarWhereInput[];
};
export type Enumnotifications_typeFieldUpdateOperationsInput = {
    set?: $Enums.notifications_type;
};
export type BoolFieldUpdateOperationsInput = {
    set?: boolean;
};
export type notificationsCreateWithoutChaptersInput = {
    id: string;
    type: $Enums.notifications_type;
    title: string;
    message: string;
    is_read?: boolean;
    created_at?: Date | string;
    related_id?: string | null;
    users: Prisma.usersCreateNestedOneWithoutNotificationsInput;
    source_user?: Prisma.usersCreateNestedOneWithoutSource_notificationsInput;
    stories?: Prisma.storiesCreateNestedOneWithoutNotificationsInput;
    comments?: Prisma.commentsCreateNestedOneWithoutNotificationsInput;
};
export type notificationsUncheckedCreateWithoutChaptersInput = {
    id: string;
    user_id: number;
    source_user_id?: number | null;
    type: $Enums.notifications_type;
    title: string;
    message: string;
    is_read?: boolean;
    created_at?: Date | string;
    related_id?: string | null;
    story_id?: string | null;
    comment_id?: string | null;
};
export type notificationsCreateOrConnectWithoutChaptersInput = {
    where: Prisma.notificationsWhereUniqueInput;
    create: Prisma.XOR<Prisma.notificationsCreateWithoutChaptersInput, Prisma.notificationsUncheckedCreateWithoutChaptersInput>;
};
export type notificationsCreateManyChaptersInputEnvelope = {
    data: Prisma.notificationsCreateManyChaptersInput | Prisma.notificationsCreateManyChaptersInput[];
    skipDuplicates?: boolean;
};
export type notificationsUpsertWithWhereUniqueWithoutChaptersInput = {
    where: Prisma.notificationsWhereUniqueInput;
    update: Prisma.XOR<Prisma.notificationsUpdateWithoutChaptersInput, Prisma.notificationsUncheckedUpdateWithoutChaptersInput>;
    create: Prisma.XOR<Prisma.notificationsCreateWithoutChaptersInput, Prisma.notificationsUncheckedCreateWithoutChaptersInput>;
};
export type notificationsUpdateWithWhereUniqueWithoutChaptersInput = {
    where: Prisma.notificationsWhereUniqueInput;
    data: Prisma.XOR<Prisma.notificationsUpdateWithoutChaptersInput, Prisma.notificationsUncheckedUpdateWithoutChaptersInput>;
};
export type notificationsUpdateManyWithWhereWithoutChaptersInput = {
    where: Prisma.notificationsScalarWhereInput;
    data: Prisma.XOR<Prisma.notificationsUpdateManyMutationInput, Prisma.notificationsUncheckedUpdateManyWithoutChaptersInput>;
};
export type notificationsScalarWhereInput = {
    AND?: Prisma.notificationsScalarWhereInput | Prisma.notificationsScalarWhereInput[];
    OR?: Prisma.notificationsScalarWhereInput[];
    NOT?: Prisma.notificationsScalarWhereInput | Prisma.notificationsScalarWhereInput[];
    id?: Prisma.StringFilter<"notifications"> | string;
    user_id?: Prisma.IntFilter<"notifications"> | number;
    source_user_id?: Prisma.IntNullableFilter<"notifications"> | number | null;
    type?: Prisma.Enumnotifications_typeFilter<"notifications"> | $Enums.notifications_type;
    title?: Prisma.StringFilter<"notifications"> | string;
    message?: Prisma.StringFilter<"notifications"> | string;
    is_read?: Prisma.BoolFilter<"notifications"> | boolean;
    created_at?: Prisma.DateTimeFilter<"notifications"> | Date | string;
    related_id?: Prisma.StringNullableFilter<"notifications"> | string | null;
    story_id?: Prisma.StringNullableFilter<"notifications"> | string | null;
    chapter_id?: Prisma.StringNullableFilter<"notifications"> | string | null;
    comment_id?: Prisma.StringNullableFilter<"notifications"> | string | null;
};
export type notificationsCreateWithoutStoriesInput = {
    id: string;
    type: $Enums.notifications_type;
    title: string;
    message: string;
    is_read?: boolean;
    created_at?: Date | string;
    related_id?: string | null;
    users: Prisma.usersCreateNestedOneWithoutNotificationsInput;
    source_user?: Prisma.usersCreateNestedOneWithoutSource_notificationsInput;
    chapters?: Prisma.chaptersCreateNestedOneWithoutNotificationsInput;
    comments?: Prisma.commentsCreateNestedOneWithoutNotificationsInput;
};
export type notificationsUncheckedCreateWithoutStoriesInput = {
    id: string;
    user_id: number;
    source_user_id?: number | null;
    type: $Enums.notifications_type;
    title: string;
    message: string;
    is_read?: boolean;
    created_at?: Date | string;
    related_id?: string | null;
    chapter_id?: string | null;
    comment_id?: string | null;
};
export type notificationsCreateOrConnectWithoutStoriesInput = {
    where: Prisma.notificationsWhereUniqueInput;
    create: Prisma.XOR<Prisma.notificationsCreateWithoutStoriesInput, Prisma.notificationsUncheckedCreateWithoutStoriesInput>;
};
export type notificationsCreateManyStoriesInputEnvelope = {
    data: Prisma.notificationsCreateManyStoriesInput | Prisma.notificationsCreateManyStoriesInput[];
    skipDuplicates?: boolean;
};
export type notificationsUpsertWithWhereUniqueWithoutStoriesInput = {
    where: Prisma.notificationsWhereUniqueInput;
    update: Prisma.XOR<Prisma.notificationsUpdateWithoutStoriesInput, Prisma.notificationsUncheckedUpdateWithoutStoriesInput>;
    create: Prisma.XOR<Prisma.notificationsCreateWithoutStoriesInput, Prisma.notificationsUncheckedCreateWithoutStoriesInput>;
};
export type notificationsUpdateWithWhereUniqueWithoutStoriesInput = {
    where: Prisma.notificationsWhereUniqueInput;
    data: Prisma.XOR<Prisma.notificationsUpdateWithoutStoriesInput, Prisma.notificationsUncheckedUpdateWithoutStoriesInput>;
};
export type notificationsUpdateManyWithWhereWithoutStoriesInput = {
    where: Prisma.notificationsScalarWhereInput;
    data: Prisma.XOR<Prisma.notificationsUpdateManyMutationInput, Prisma.notificationsUncheckedUpdateManyWithoutStoriesInput>;
};
export type notificationsCreateWithoutUsersInput = {
    id: string;
    type: $Enums.notifications_type;
    title: string;
    message: string;
    is_read?: boolean;
    created_at?: Date | string;
    related_id?: string | null;
    source_user?: Prisma.usersCreateNestedOneWithoutSource_notificationsInput;
    stories?: Prisma.storiesCreateNestedOneWithoutNotificationsInput;
    chapters?: Prisma.chaptersCreateNestedOneWithoutNotificationsInput;
    comments?: Prisma.commentsCreateNestedOneWithoutNotificationsInput;
};
export type notificationsUncheckedCreateWithoutUsersInput = {
    id: string;
    source_user_id?: number | null;
    type: $Enums.notifications_type;
    title: string;
    message: string;
    is_read?: boolean;
    created_at?: Date | string;
    related_id?: string | null;
    story_id?: string | null;
    chapter_id?: string | null;
    comment_id?: string | null;
};
export type notificationsCreateOrConnectWithoutUsersInput = {
    where: Prisma.notificationsWhereUniqueInput;
    create: Prisma.XOR<Prisma.notificationsCreateWithoutUsersInput, Prisma.notificationsUncheckedCreateWithoutUsersInput>;
};
export type notificationsCreateManyUsersInputEnvelope = {
    data: Prisma.notificationsCreateManyUsersInput | Prisma.notificationsCreateManyUsersInput[];
    skipDuplicates?: boolean;
};
export type notificationsCreateWithoutSource_userInput = {
    id: string;
    type: $Enums.notifications_type;
    title: string;
    message: string;
    is_read?: boolean;
    created_at?: Date | string;
    related_id?: string | null;
    users: Prisma.usersCreateNestedOneWithoutNotificationsInput;
    stories?: Prisma.storiesCreateNestedOneWithoutNotificationsInput;
    chapters?: Prisma.chaptersCreateNestedOneWithoutNotificationsInput;
    comments?: Prisma.commentsCreateNestedOneWithoutNotificationsInput;
};
export type notificationsUncheckedCreateWithoutSource_userInput = {
    id: string;
    user_id: number;
    type: $Enums.notifications_type;
    title: string;
    message: string;
    is_read?: boolean;
    created_at?: Date | string;
    related_id?: string | null;
    story_id?: string | null;
    chapter_id?: string | null;
    comment_id?: string | null;
};
export type notificationsCreateOrConnectWithoutSource_userInput = {
    where: Prisma.notificationsWhereUniqueInput;
    create: Prisma.XOR<Prisma.notificationsCreateWithoutSource_userInput, Prisma.notificationsUncheckedCreateWithoutSource_userInput>;
};
export type notificationsCreateManySource_userInputEnvelope = {
    data: Prisma.notificationsCreateManySource_userInput | Prisma.notificationsCreateManySource_userInput[];
    skipDuplicates?: boolean;
};
export type notificationsUpsertWithWhereUniqueWithoutUsersInput = {
    where: Prisma.notificationsWhereUniqueInput;
    update: Prisma.XOR<Prisma.notificationsUpdateWithoutUsersInput, Prisma.notificationsUncheckedUpdateWithoutUsersInput>;
    create: Prisma.XOR<Prisma.notificationsCreateWithoutUsersInput, Prisma.notificationsUncheckedCreateWithoutUsersInput>;
};
export type notificationsUpdateWithWhereUniqueWithoutUsersInput = {
    where: Prisma.notificationsWhereUniqueInput;
    data: Prisma.XOR<Prisma.notificationsUpdateWithoutUsersInput, Prisma.notificationsUncheckedUpdateWithoutUsersInput>;
};
export type notificationsUpdateManyWithWhereWithoutUsersInput = {
    where: Prisma.notificationsScalarWhereInput;
    data: Prisma.XOR<Prisma.notificationsUpdateManyMutationInput, Prisma.notificationsUncheckedUpdateManyWithoutUsersInput>;
};
export type notificationsUpsertWithWhereUniqueWithoutSource_userInput = {
    where: Prisma.notificationsWhereUniqueInput;
    update: Prisma.XOR<Prisma.notificationsUpdateWithoutSource_userInput, Prisma.notificationsUncheckedUpdateWithoutSource_userInput>;
    create: Prisma.XOR<Prisma.notificationsCreateWithoutSource_userInput, Prisma.notificationsUncheckedCreateWithoutSource_userInput>;
};
export type notificationsUpdateWithWhereUniqueWithoutSource_userInput = {
    where: Prisma.notificationsWhereUniqueInput;
    data: Prisma.XOR<Prisma.notificationsUpdateWithoutSource_userInput, Prisma.notificationsUncheckedUpdateWithoutSource_userInput>;
};
export type notificationsUpdateManyWithWhereWithoutSource_userInput = {
    where: Prisma.notificationsScalarWhereInput;
    data: Prisma.XOR<Prisma.notificationsUpdateManyMutationInput, Prisma.notificationsUncheckedUpdateManyWithoutSource_userInput>;
};
export type notificationsCreateWithoutCommentsInput = {
    id: string;
    type: $Enums.notifications_type;
    title: string;
    message: string;
    is_read?: boolean;
    created_at?: Date | string;
    related_id?: string | null;
    users: Prisma.usersCreateNestedOneWithoutNotificationsInput;
    source_user?: Prisma.usersCreateNestedOneWithoutSource_notificationsInput;
    stories?: Prisma.storiesCreateNestedOneWithoutNotificationsInput;
    chapters?: Prisma.chaptersCreateNestedOneWithoutNotificationsInput;
};
export type notificationsUncheckedCreateWithoutCommentsInput = {
    id: string;
    user_id: number;
    source_user_id?: number | null;
    type: $Enums.notifications_type;
    title: string;
    message: string;
    is_read?: boolean;
    created_at?: Date | string;
    related_id?: string | null;
    story_id?: string | null;
    chapter_id?: string | null;
};
export type notificationsCreateOrConnectWithoutCommentsInput = {
    where: Prisma.notificationsWhereUniqueInput;
    create: Prisma.XOR<Prisma.notificationsCreateWithoutCommentsInput, Prisma.notificationsUncheckedCreateWithoutCommentsInput>;
};
export type notificationsCreateManyCommentsInputEnvelope = {
    data: Prisma.notificationsCreateManyCommentsInput | Prisma.notificationsCreateManyCommentsInput[];
    skipDuplicates?: boolean;
};
export type notificationsUpsertWithWhereUniqueWithoutCommentsInput = {
    where: Prisma.notificationsWhereUniqueInput;
    update: Prisma.XOR<Prisma.notificationsUpdateWithoutCommentsInput, Prisma.notificationsUncheckedUpdateWithoutCommentsInput>;
    create: Prisma.XOR<Prisma.notificationsCreateWithoutCommentsInput, Prisma.notificationsUncheckedCreateWithoutCommentsInput>;
};
export type notificationsUpdateWithWhereUniqueWithoutCommentsInput = {
    where: Prisma.notificationsWhereUniqueInput;
    data: Prisma.XOR<Prisma.notificationsUpdateWithoutCommentsInput, Prisma.notificationsUncheckedUpdateWithoutCommentsInput>;
};
export type notificationsUpdateManyWithWhereWithoutCommentsInput = {
    where: Prisma.notificationsScalarWhereInput;
    data: Prisma.XOR<Prisma.notificationsUpdateManyMutationInput, Prisma.notificationsUncheckedUpdateManyWithoutCommentsInput>;
};
export type notificationsCreateManyChaptersInput = {
    id: string;
    user_id: number;
    source_user_id?: number | null;
    type: $Enums.notifications_type;
    title: string;
    message: string;
    is_read?: boolean;
    created_at?: Date | string;
    related_id?: string | null;
    story_id?: string | null;
    comment_id?: string | null;
};
export type notificationsUpdateWithoutChaptersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    message?: Prisma.StringFieldUpdateOperationsInput | string;
    is_read?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    related_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    users?: Prisma.usersUpdateOneRequiredWithoutNotificationsNestedInput;
    source_user?: Prisma.usersUpdateOneWithoutSource_notificationsNestedInput;
    stories?: Prisma.storiesUpdateOneWithoutNotificationsNestedInput;
    comments?: Prisma.commentsUpdateOneWithoutNotificationsNestedInput;
};
export type notificationsUncheckedUpdateWithoutChaptersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.IntFieldUpdateOperationsInput | number;
    source_user_id?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    type?: Prisma.Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    message?: Prisma.StringFieldUpdateOperationsInput | string;
    is_read?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    related_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    story_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    comment_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type notificationsUncheckedUpdateManyWithoutChaptersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.IntFieldUpdateOperationsInput | number;
    source_user_id?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    type?: Prisma.Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    message?: Prisma.StringFieldUpdateOperationsInput | string;
    is_read?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    related_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    story_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    comment_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type notificationsCreateManyStoriesInput = {
    id: string;
    user_id: number;
    source_user_id?: number | null;
    type: $Enums.notifications_type;
    title: string;
    message: string;
    is_read?: boolean;
    created_at?: Date | string;
    related_id?: string | null;
    chapter_id?: string | null;
    comment_id?: string | null;
};
export type notificationsUpdateWithoutStoriesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    message?: Prisma.StringFieldUpdateOperationsInput | string;
    is_read?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    related_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    users?: Prisma.usersUpdateOneRequiredWithoutNotificationsNestedInput;
    source_user?: Prisma.usersUpdateOneWithoutSource_notificationsNestedInput;
    chapters?: Prisma.chaptersUpdateOneWithoutNotificationsNestedInput;
    comments?: Prisma.commentsUpdateOneWithoutNotificationsNestedInput;
};
export type notificationsUncheckedUpdateWithoutStoriesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.IntFieldUpdateOperationsInput | number;
    source_user_id?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    type?: Prisma.Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    message?: Prisma.StringFieldUpdateOperationsInput | string;
    is_read?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    related_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    chapter_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    comment_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type notificationsUncheckedUpdateManyWithoutStoriesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.IntFieldUpdateOperationsInput | number;
    source_user_id?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    type?: Prisma.Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    message?: Prisma.StringFieldUpdateOperationsInput | string;
    is_read?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    related_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    chapter_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    comment_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type notificationsCreateManyUsersInput = {
    id: string;
    source_user_id?: number | null;
    type: $Enums.notifications_type;
    title: string;
    message: string;
    is_read?: boolean;
    created_at?: Date | string;
    related_id?: string | null;
    story_id?: string | null;
    chapter_id?: string | null;
    comment_id?: string | null;
};
export type notificationsCreateManySource_userInput = {
    id: string;
    user_id: number;
    type: $Enums.notifications_type;
    title: string;
    message: string;
    is_read?: boolean;
    created_at?: Date | string;
    related_id?: string | null;
    story_id?: string | null;
    chapter_id?: string | null;
    comment_id?: string | null;
};
export type notificationsUpdateWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    message?: Prisma.StringFieldUpdateOperationsInput | string;
    is_read?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    related_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    source_user?: Prisma.usersUpdateOneWithoutSource_notificationsNestedInput;
    stories?: Prisma.storiesUpdateOneWithoutNotificationsNestedInput;
    chapters?: Prisma.chaptersUpdateOneWithoutNotificationsNestedInput;
    comments?: Prisma.commentsUpdateOneWithoutNotificationsNestedInput;
};
export type notificationsUncheckedUpdateWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    source_user_id?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    type?: Prisma.Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    message?: Prisma.StringFieldUpdateOperationsInput | string;
    is_read?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    related_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    story_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    chapter_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    comment_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type notificationsUncheckedUpdateManyWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    source_user_id?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    type?: Prisma.Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    message?: Prisma.StringFieldUpdateOperationsInput | string;
    is_read?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    related_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    story_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    chapter_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    comment_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type notificationsUpdateWithoutSource_userInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    message?: Prisma.StringFieldUpdateOperationsInput | string;
    is_read?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    related_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    users?: Prisma.usersUpdateOneRequiredWithoutNotificationsNestedInput;
    stories?: Prisma.storiesUpdateOneWithoutNotificationsNestedInput;
    chapters?: Prisma.chaptersUpdateOneWithoutNotificationsNestedInput;
    comments?: Prisma.commentsUpdateOneWithoutNotificationsNestedInput;
};
export type notificationsUncheckedUpdateWithoutSource_userInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.IntFieldUpdateOperationsInput | number;
    type?: Prisma.Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    message?: Prisma.StringFieldUpdateOperationsInput | string;
    is_read?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    related_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    story_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    chapter_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    comment_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type notificationsUncheckedUpdateManyWithoutSource_userInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.IntFieldUpdateOperationsInput | number;
    type?: Prisma.Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    message?: Prisma.StringFieldUpdateOperationsInput | string;
    is_read?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    related_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    story_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    chapter_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    comment_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type notificationsCreateManyCommentsInput = {
    id: string;
    user_id: number;
    source_user_id?: number | null;
    type: $Enums.notifications_type;
    title: string;
    message: string;
    is_read?: boolean;
    created_at?: Date | string;
    related_id?: string | null;
    story_id?: string | null;
    chapter_id?: string | null;
};
export type notificationsUpdateWithoutCommentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    message?: Prisma.StringFieldUpdateOperationsInput | string;
    is_read?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    related_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    users?: Prisma.usersUpdateOneRequiredWithoutNotificationsNestedInput;
    source_user?: Prisma.usersUpdateOneWithoutSource_notificationsNestedInput;
    stories?: Prisma.storiesUpdateOneWithoutNotificationsNestedInput;
    chapters?: Prisma.chaptersUpdateOneWithoutNotificationsNestedInput;
};
export type notificationsUncheckedUpdateWithoutCommentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.IntFieldUpdateOperationsInput | number;
    source_user_id?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    type?: Prisma.Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    message?: Prisma.StringFieldUpdateOperationsInput | string;
    is_read?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    related_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    story_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    chapter_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type notificationsUncheckedUpdateManyWithoutCommentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.IntFieldUpdateOperationsInput | number;
    source_user_id?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    type?: Prisma.Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    message?: Prisma.StringFieldUpdateOperationsInput | string;
    is_read?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    related_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    story_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    chapter_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type notificationsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    user_id?: boolean;
    source_user_id?: boolean;
    type?: boolean;
    title?: boolean;
    message?: boolean;
    is_read?: boolean;
    created_at?: boolean;
    related_id?: boolean;
    story_id?: boolean;
    chapter_id?: boolean;
    comment_id?: boolean;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
    source_user?: boolean | Prisma.notifications$source_userArgs<ExtArgs>;
    stories?: boolean | Prisma.notifications$storiesArgs<ExtArgs>;
    chapters?: boolean | Prisma.notifications$chaptersArgs<ExtArgs>;
    comments?: boolean | Prisma.notifications$commentsArgs<ExtArgs>;
}, ExtArgs["result"]["notifications"]>;
export type notificationsSelectScalar = {
    id?: boolean;
    user_id?: boolean;
    source_user_id?: boolean;
    type?: boolean;
    title?: boolean;
    message?: boolean;
    is_read?: boolean;
    created_at?: boolean;
    related_id?: boolean;
    story_id?: boolean;
    chapter_id?: boolean;
    comment_id?: boolean;
};
export type notificationsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "user_id" | "source_user_id" | "type" | "title" | "message" | "is_read" | "created_at" | "related_id" | "story_id" | "chapter_id" | "comment_id", ExtArgs["result"]["notifications"]>;
export type notificationsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
    source_user?: boolean | Prisma.notifications$source_userArgs<ExtArgs>;
    stories?: boolean | Prisma.notifications$storiesArgs<ExtArgs>;
    chapters?: boolean | Prisma.notifications$chaptersArgs<ExtArgs>;
    comments?: boolean | Prisma.notifications$commentsArgs<ExtArgs>;
};
export type $notificationsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "notifications";
    objects: {
        users: Prisma.$usersPayload<ExtArgs>;
        source_user: Prisma.$usersPayload<ExtArgs> | null;
        stories: Prisma.$storiesPayload<ExtArgs> | null;
        chapters: Prisma.$chaptersPayload<ExtArgs> | null;
        comments: Prisma.$commentsPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        user_id: number;
        source_user_id: number | null;
        type: $Enums.notifications_type;
        title: string;
        message: string;
        is_read: boolean;
        created_at: Date;
        related_id: string | null;
        story_id: string | null;
        chapter_id: string | null;
        comment_id: string | null;
    }, ExtArgs["result"]["notifications"]>;
    composites: {};
};
export type notificationsGetPayload<S extends boolean | null | undefined | notificationsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$notificationsPayload, S>;
export type notificationsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<notificationsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: NotificationsCountAggregateInputType | true;
};
export interface notificationsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['notifications'];
        meta: {
            name: 'notifications';
        };
    };
    findUnique<T extends notificationsFindUniqueArgs>(args: Prisma.SelectSubset<T, notificationsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__notificationsClient<runtime.Types.Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends notificationsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, notificationsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__notificationsClient<runtime.Types.Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends notificationsFindFirstArgs>(args?: Prisma.SelectSubset<T, notificationsFindFirstArgs<ExtArgs>>): Prisma.Prisma__notificationsClient<runtime.Types.Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends notificationsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, notificationsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__notificationsClient<runtime.Types.Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends notificationsFindManyArgs>(args?: Prisma.SelectSubset<T, notificationsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends notificationsCreateArgs>(args: Prisma.SelectSubset<T, notificationsCreateArgs<ExtArgs>>): Prisma.Prisma__notificationsClient<runtime.Types.Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends notificationsCreateManyArgs>(args?: Prisma.SelectSubset<T, notificationsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    delete<T extends notificationsDeleteArgs>(args: Prisma.SelectSubset<T, notificationsDeleteArgs<ExtArgs>>): Prisma.Prisma__notificationsClient<runtime.Types.Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends notificationsUpdateArgs>(args: Prisma.SelectSubset<T, notificationsUpdateArgs<ExtArgs>>): Prisma.Prisma__notificationsClient<runtime.Types.Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends notificationsDeleteManyArgs>(args?: Prisma.SelectSubset<T, notificationsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends notificationsUpdateManyArgs>(args: Prisma.SelectSubset<T, notificationsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    upsert<T extends notificationsUpsertArgs>(args: Prisma.SelectSubset<T, notificationsUpsertArgs<ExtArgs>>): Prisma.Prisma__notificationsClient<runtime.Types.Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends notificationsCountArgs>(args?: Prisma.Subset<T, notificationsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], NotificationsCountAggregateOutputType> : number>;
    aggregate<T extends NotificationsAggregateArgs>(args: Prisma.Subset<T, NotificationsAggregateArgs>): Prisma.PrismaPromise<GetNotificationsAggregateType<T>>;
    groupBy<T extends notificationsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: notificationsGroupByArgs['orderBy'];
    } : {
        orderBy?: notificationsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, notificationsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetNotificationsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: notificationsFieldRefs;
}
export interface Prisma__notificationsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    users<T extends Prisma.usersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.usersDefaultArgs<ExtArgs>>): Prisma.Prisma__usersClient<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    source_user<T extends Prisma.notifications$source_userArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.notifications$source_userArgs<ExtArgs>>): Prisma.Prisma__usersClient<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    stories<T extends Prisma.notifications$storiesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.notifications$storiesArgs<ExtArgs>>): Prisma.Prisma__storiesClient<runtime.Types.Result.GetResult<Prisma.$storiesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    chapters<T extends Prisma.notifications$chaptersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.notifications$chaptersArgs<ExtArgs>>): Prisma.Prisma__chaptersClient<runtime.Types.Result.GetResult<Prisma.$chaptersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    comments<T extends Prisma.notifications$commentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.notifications$commentsArgs<ExtArgs>>): Prisma.Prisma__commentsClient<runtime.Types.Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface notificationsFieldRefs {
    readonly id: Prisma.FieldRef<"notifications", 'String'>;
    readonly user_id: Prisma.FieldRef<"notifications", 'Int'>;
    readonly source_user_id: Prisma.FieldRef<"notifications", 'Int'>;
    readonly type: Prisma.FieldRef<"notifications", 'notifications_type'>;
    readonly title: Prisma.FieldRef<"notifications", 'String'>;
    readonly message: Prisma.FieldRef<"notifications", 'String'>;
    readonly is_read: Prisma.FieldRef<"notifications", 'Boolean'>;
    readonly created_at: Prisma.FieldRef<"notifications", 'DateTime'>;
    readonly related_id: Prisma.FieldRef<"notifications", 'String'>;
    readonly story_id: Prisma.FieldRef<"notifications", 'String'>;
    readonly chapter_id: Prisma.FieldRef<"notifications", 'String'>;
    readonly comment_id: Prisma.FieldRef<"notifications", 'String'>;
}
export type notificationsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.notificationsSelect<ExtArgs> | null;
    omit?: Prisma.notificationsOmit<ExtArgs> | null;
    include?: Prisma.notificationsInclude<ExtArgs> | null;
    where: Prisma.notificationsWhereUniqueInput;
};
export type notificationsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.notificationsSelect<ExtArgs> | null;
    omit?: Prisma.notificationsOmit<ExtArgs> | null;
    include?: Prisma.notificationsInclude<ExtArgs> | null;
    where: Prisma.notificationsWhereUniqueInput;
};
export type notificationsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type notificationsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type notificationsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type notificationsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.notificationsSelect<ExtArgs> | null;
    omit?: Prisma.notificationsOmit<ExtArgs> | null;
    include?: Prisma.notificationsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.notificationsCreateInput, Prisma.notificationsUncheckedCreateInput>;
};
export type notificationsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.notificationsCreateManyInput | Prisma.notificationsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type notificationsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.notificationsSelect<ExtArgs> | null;
    omit?: Prisma.notificationsOmit<ExtArgs> | null;
    include?: Prisma.notificationsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.notificationsUpdateInput, Prisma.notificationsUncheckedUpdateInput>;
    where: Prisma.notificationsWhereUniqueInput;
};
export type notificationsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.notificationsUpdateManyMutationInput, Prisma.notificationsUncheckedUpdateManyInput>;
    where?: Prisma.notificationsWhereInput;
    limit?: number;
};
export type notificationsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.notificationsSelect<ExtArgs> | null;
    omit?: Prisma.notificationsOmit<ExtArgs> | null;
    include?: Prisma.notificationsInclude<ExtArgs> | null;
    where: Prisma.notificationsWhereUniqueInput;
    create: Prisma.XOR<Prisma.notificationsCreateInput, Prisma.notificationsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.notificationsUpdateInput, Prisma.notificationsUncheckedUpdateInput>;
};
export type notificationsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.notificationsSelect<ExtArgs> | null;
    omit?: Prisma.notificationsOmit<ExtArgs> | null;
    include?: Prisma.notificationsInclude<ExtArgs> | null;
    where: Prisma.notificationsWhereUniqueInput;
};
export type notificationsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.notificationsWhereInput;
    limit?: number;
};
export type notifications$source_userArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.usersSelect<ExtArgs> | null;
    omit?: Prisma.usersOmit<ExtArgs> | null;
    include?: Prisma.usersInclude<ExtArgs> | null;
    where?: Prisma.usersWhereInput;
};
export type notifications$storiesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.storiesSelect<ExtArgs> | null;
    omit?: Prisma.storiesOmit<ExtArgs> | null;
    include?: Prisma.storiesInclude<ExtArgs> | null;
    where?: Prisma.storiesWhereInput;
};
export type notifications$chaptersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.chaptersSelect<ExtArgs> | null;
    omit?: Prisma.chaptersOmit<ExtArgs> | null;
    include?: Prisma.chaptersInclude<ExtArgs> | null;
    where?: Prisma.chaptersWhereInput;
};
export type notifications$commentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.commentsSelect<ExtArgs> | null;
    omit?: Prisma.commentsOmit<ExtArgs> | null;
    include?: Prisma.commentsInclude<ExtArgs> | null;
    where?: Prisma.commentsWhereInput;
};
export type notificationsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.notificationsSelect<ExtArgs> | null;
    omit?: Prisma.notificationsOmit<ExtArgs> | null;
    include?: Prisma.notificationsInclude<ExtArgs> | null;
};
