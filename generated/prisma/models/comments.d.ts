import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type commentsModel = runtime.Types.Result.DefaultSelection<Prisma.$commentsPayload>;
export type AggregateComments = {
    _count: CommentsCountAggregateOutputType | null;
    _avg: CommentsAvgAggregateOutputType | null;
    _sum: CommentsSumAggregateOutputType | null;
    _min: CommentsMinAggregateOutputType | null;
    _max: CommentsMaxAggregateOutputType | null;
};
export type CommentsAvgAggregateOutputType = {
    user_id: number | null;
};
export type CommentsSumAggregateOutputType = {
    user_id: number | null;
};
export type CommentsMinAggregateOutputType = {
    id: string | null;
    user_id: number | null;
    story_id: string | null;
    parent_id: string | null;
    content: string | null;
    created_at: Date | null;
};
export type CommentsMaxAggregateOutputType = {
    id: string | null;
    user_id: number | null;
    story_id: string | null;
    parent_id: string | null;
    content: string | null;
    created_at: Date | null;
};
export type CommentsCountAggregateOutputType = {
    id: number;
    user_id: number;
    story_id: number;
    parent_id: number;
    content: number;
    created_at: number;
    _all: number;
};
export type CommentsAvgAggregateInputType = {
    user_id?: true;
};
export type CommentsSumAggregateInputType = {
    user_id?: true;
};
export type CommentsMinAggregateInputType = {
    id?: true;
    user_id?: true;
    story_id?: true;
    parent_id?: true;
    content?: true;
    created_at?: true;
};
export type CommentsMaxAggregateInputType = {
    id?: true;
    user_id?: true;
    story_id?: true;
    parent_id?: true;
    content?: true;
    created_at?: true;
};
export type CommentsCountAggregateInputType = {
    id?: true;
    user_id?: true;
    story_id?: true;
    parent_id?: true;
    content?: true;
    created_at?: true;
    _all?: true;
};
export type CommentsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.commentsWhereInput;
    orderBy?: Prisma.commentsOrderByWithRelationInput | Prisma.commentsOrderByWithRelationInput[];
    cursor?: Prisma.commentsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | CommentsCountAggregateInputType;
    _avg?: CommentsAvgAggregateInputType;
    _sum?: CommentsSumAggregateInputType;
    _min?: CommentsMinAggregateInputType;
    _max?: CommentsMaxAggregateInputType;
};
export type GetCommentsAggregateType<T extends CommentsAggregateArgs> = {
    [P in keyof T & keyof AggregateComments]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateComments[P]> : Prisma.GetScalarType<T[P], AggregateComments[P]>;
};
export type commentsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.commentsWhereInput;
    orderBy?: Prisma.commentsOrderByWithAggregationInput | Prisma.commentsOrderByWithAggregationInput[];
    by: Prisma.CommentsScalarFieldEnum[] | Prisma.CommentsScalarFieldEnum;
    having?: Prisma.commentsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: CommentsCountAggregateInputType | true;
    _avg?: CommentsAvgAggregateInputType;
    _sum?: CommentsSumAggregateInputType;
    _min?: CommentsMinAggregateInputType;
    _max?: CommentsMaxAggregateInputType;
};
export type CommentsGroupByOutputType = {
    id: string;
    user_id: number;
    story_id: string;
    parent_id: string | null;
    content: string;
    created_at: Date;
    _count: CommentsCountAggregateOutputType | null;
    _avg: CommentsAvgAggregateOutputType | null;
    _sum: CommentsSumAggregateOutputType | null;
    _min: CommentsMinAggregateOutputType | null;
    _max: CommentsMaxAggregateOutputType | null;
};
export type GetCommentsGroupByPayload<T extends commentsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<CommentsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof CommentsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], CommentsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], CommentsGroupByOutputType[P]>;
}>>;
export type commentsWhereInput = {
    AND?: Prisma.commentsWhereInput | Prisma.commentsWhereInput[];
    OR?: Prisma.commentsWhereInput[];
    NOT?: Prisma.commentsWhereInput | Prisma.commentsWhereInput[];
    id?: Prisma.StringFilter<"comments"> | string;
    user_id?: Prisma.IntFilter<"comments"> | number;
    story_id?: Prisma.StringFilter<"comments"> | string;
    parent_id?: Prisma.StringNullableFilter<"comments"> | string | null;
    content?: Prisma.StringFilter<"comments"> | string;
    created_at?: Prisma.DateTimeFilter<"comments"> | Date | string;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
    stories?: Prisma.XOR<Prisma.StoriesScalarRelationFilter, Prisma.storiesWhereInput>;
    parent?: Prisma.XOR<Prisma.CommentsNullableScalarRelationFilter, Prisma.commentsWhereInput> | null;
    replies?: Prisma.CommentsListRelationFilter;
    notifications?: Prisma.NotificationsListRelationFilter;
};
export type commentsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    story_id?: Prisma.SortOrder;
    parent_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    content?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    users?: Prisma.usersOrderByWithRelationInput;
    stories?: Prisma.storiesOrderByWithRelationInput;
    parent?: Prisma.commentsOrderByWithRelationInput;
    replies?: Prisma.commentsOrderByRelationAggregateInput;
    notifications?: Prisma.notificationsOrderByRelationAggregateInput;
    _relevance?: Prisma.commentsOrderByRelevanceInput;
};
export type commentsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.commentsWhereInput | Prisma.commentsWhereInput[];
    OR?: Prisma.commentsWhereInput[];
    NOT?: Prisma.commentsWhereInput | Prisma.commentsWhereInput[];
    user_id?: Prisma.IntFilter<"comments"> | number;
    story_id?: Prisma.StringFilter<"comments"> | string;
    parent_id?: Prisma.StringNullableFilter<"comments"> | string | null;
    content?: Prisma.StringFilter<"comments"> | string;
    created_at?: Prisma.DateTimeFilter<"comments"> | Date | string;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
    stories?: Prisma.XOR<Prisma.StoriesScalarRelationFilter, Prisma.storiesWhereInput>;
    parent?: Prisma.XOR<Prisma.CommentsNullableScalarRelationFilter, Prisma.commentsWhereInput> | null;
    replies?: Prisma.CommentsListRelationFilter;
    notifications?: Prisma.NotificationsListRelationFilter;
}, "id">;
export type commentsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    story_id?: Prisma.SortOrder;
    parent_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    content?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    _count?: Prisma.commentsCountOrderByAggregateInput;
    _avg?: Prisma.commentsAvgOrderByAggregateInput;
    _max?: Prisma.commentsMaxOrderByAggregateInput;
    _min?: Prisma.commentsMinOrderByAggregateInput;
    _sum?: Prisma.commentsSumOrderByAggregateInput;
};
export type commentsScalarWhereWithAggregatesInput = {
    AND?: Prisma.commentsScalarWhereWithAggregatesInput | Prisma.commentsScalarWhereWithAggregatesInput[];
    OR?: Prisma.commentsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.commentsScalarWhereWithAggregatesInput | Prisma.commentsScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"comments"> | string;
    user_id?: Prisma.IntWithAggregatesFilter<"comments"> | number;
    story_id?: Prisma.StringWithAggregatesFilter<"comments"> | string;
    parent_id?: Prisma.StringNullableWithAggregatesFilter<"comments"> | string | null;
    content?: Prisma.StringWithAggregatesFilter<"comments"> | string;
    created_at?: Prisma.DateTimeWithAggregatesFilter<"comments"> | Date | string;
};
export type commentsCreateInput = {
    id: string;
    content: string;
    created_at?: Date | string;
    users: Prisma.usersCreateNestedOneWithoutCommentsInput;
    stories: Prisma.storiesCreateNestedOneWithoutCommentsInput;
    parent?: Prisma.commentsCreateNestedOneWithoutRepliesInput;
    replies?: Prisma.commentsCreateNestedManyWithoutParentInput;
    notifications?: Prisma.notificationsCreateNestedManyWithoutCommentsInput;
};
export type commentsUncheckedCreateInput = {
    id: string;
    user_id: number;
    story_id: string;
    parent_id?: string | null;
    content: string;
    created_at?: Date | string;
    replies?: Prisma.commentsUncheckedCreateNestedManyWithoutParentInput;
    notifications?: Prisma.notificationsUncheckedCreateNestedManyWithoutCommentsInput;
};
export type commentsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    users?: Prisma.usersUpdateOneRequiredWithoutCommentsNestedInput;
    stories?: Prisma.storiesUpdateOneRequiredWithoutCommentsNestedInput;
    parent?: Prisma.commentsUpdateOneWithoutRepliesNestedInput;
    replies?: Prisma.commentsUpdateManyWithoutParentNestedInput;
    notifications?: Prisma.notificationsUpdateManyWithoutCommentsNestedInput;
};
export type commentsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.IntFieldUpdateOperationsInput | number;
    story_id?: Prisma.StringFieldUpdateOperationsInput | string;
    parent_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    replies?: Prisma.commentsUncheckedUpdateManyWithoutParentNestedInput;
    notifications?: Prisma.notificationsUncheckedUpdateManyWithoutCommentsNestedInput;
};
export type commentsCreateManyInput = {
    id: string;
    user_id: number;
    story_id: string;
    parent_id?: string | null;
    content: string;
    created_at?: Date | string;
};
export type commentsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type commentsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.IntFieldUpdateOperationsInput | number;
    story_id?: Prisma.StringFieldUpdateOperationsInput | string;
    parent_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CommentsListRelationFilter = {
    every?: Prisma.commentsWhereInput;
    some?: Prisma.commentsWhereInput;
    none?: Prisma.commentsWhereInput;
};
export type commentsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type CommentsNullableScalarRelationFilter = {
    is?: Prisma.commentsWhereInput | null;
    isNot?: Prisma.commentsWhereInput | null;
};
export type commentsOrderByRelevanceInput = {
    fields: Prisma.commentsOrderByRelevanceFieldEnum | Prisma.commentsOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type commentsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    story_id?: Prisma.SortOrder;
    parent_id?: Prisma.SortOrder;
    content?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type commentsAvgOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
};
export type commentsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    story_id?: Prisma.SortOrder;
    parent_id?: Prisma.SortOrder;
    content?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type commentsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    story_id?: Prisma.SortOrder;
    parent_id?: Prisma.SortOrder;
    content?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type commentsSumOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
};
export type commentsCreateNestedManyWithoutStoriesInput = {
    create?: Prisma.XOR<Prisma.commentsCreateWithoutStoriesInput, Prisma.commentsUncheckedCreateWithoutStoriesInput> | Prisma.commentsCreateWithoutStoriesInput[] | Prisma.commentsUncheckedCreateWithoutStoriesInput[];
    connectOrCreate?: Prisma.commentsCreateOrConnectWithoutStoriesInput | Prisma.commentsCreateOrConnectWithoutStoriesInput[];
    createMany?: Prisma.commentsCreateManyStoriesInputEnvelope;
    connect?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
};
export type commentsUncheckedCreateNestedManyWithoutStoriesInput = {
    create?: Prisma.XOR<Prisma.commentsCreateWithoutStoriesInput, Prisma.commentsUncheckedCreateWithoutStoriesInput> | Prisma.commentsCreateWithoutStoriesInput[] | Prisma.commentsUncheckedCreateWithoutStoriesInput[];
    connectOrCreate?: Prisma.commentsCreateOrConnectWithoutStoriesInput | Prisma.commentsCreateOrConnectWithoutStoriesInput[];
    createMany?: Prisma.commentsCreateManyStoriesInputEnvelope;
    connect?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
};
export type commentsUpdateManyWithoutStoriesNestedInput = {
    create?: Prisma.XOR<Prisma.commentsCreateWithoutStoriesInput, Prisma.commentsUncheckedCreateWithoutStoriesInput> | Prisma.commentsCreateWithoutStoriesInput[] | Prisma.commentsUncheckedCreateWithoutStoriesInput[];
    connectOrCreate?: Prisma.commentsCreateOrConnectWithoutStoriesInput | Prisma.commentsCreateOrConnectWithoutStoriesInput[];
    upsert?: Prisma.commentsUpsertWithWhereUniqueWithoutStoriesInput | Prisma.commentsUpsertWithWhereUniqueWithoutStoriesInput[];
    createMany?: Prisma.commentsCreateManyStoriesInputEnvelope;
    set?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    disconnect?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    delete?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    connect?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    update?: Prisma.commentsUpdateWithWhereUniqueWithoutStoriesInput | Prisma.commentsUpdateWithWhereUniqueWithoutStoriesInput[];
    updateMany?: Prisma.commentsUpdateManyWithWhereWithoutStoriesInput | Prisma.commentsUpdateManyWithWhereWithoutStoriesInput[];
    deleteMany?: Prisma.commentsScalarWhereInput | Prisma.commentsScalarWhereInput[];
};
export type commentsUncheckedUpdateManyWithoutStoriesNestedInput = {
    create?: Prisma.XOR<Prisma.commentsCreateWithoutStoriesInput, Prisma.commentsUncheckedCreateWithoutStoriesInput> | Prisma.commentsCreateWithoutStoriesInput[] | Prisma.commentsUncheckedCreateWithoutStoriesInput[];
    connectOrCreate?: Prisma.commentsCreateOrConnectWithoutStoriesInput | Prisma.commentsCreateOrConnectWithoutStoriesInput[];
    upsert?: Prisma.commentsUpsertWithWhereUniqueWithoutStoriesInput | Prisma.commentsUpsertWithWhereUniqueWithoutStoriesInput[];
    createMany?: Prisma.commentsCreateManyStoriesInputEnvelope;
    set?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    disconnect?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    delete?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    connect?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    update?: Prisma.commentsUpdateWithWhereUniqueWithoutStoriesInput | Prisma.commentsUpdateWithWhereUniqueWithoutStoriesInput[];
    updateMany?: Prisma.commentsUpdateManyWithWhereWithoutStoriesInput | Prisma.commentsUpdateManyWithWhereWithoutStoriesInput[];
    deleteMany?: Prisma.commentsScalarWhereInput | Prisma.commentsScalarWhereInput[];
};
export type commentsCreateNestedManyWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.commentsCreateWithoutUsersInput, Prisma.commentsUncheckedCreateWithoutUsersInput> | Prisma.commentsCreateWithoutUsersInput[] | Prisma.commentsUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.commentsCreateOrConnectWithoutUsersInput | Prisma.commentsCreateOrConnectWithoutUsersInput[];
    createMany?: Prisma.commentsCreateManyUsersInputEnvelope;
    connect?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
};
export type commentsUncheckedCreateNestedManyWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.commentsCreateWithoutUsersInput, Prisma.commentsUncheckedCreateWithoutUsersInput> | Prisma.commentsCreateWithoutUsersInput[] | Prisma.commentsUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.commentsCreateOrConnectWithoutUsersInput | Prisma.commentsCreateOrConnectWithoutUsersInput[];
    createMany?: Prisma.commentsCreateManyUsersInputEnvelope;
    connect?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
};
export type commentsUpdateManyWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.commentsCreateWithoutUsersInput, Prisma.commentsUncheckedCreateWithoutUsersInput> | Prisma.commentsCreateWithoutUsersInput[] | Prisma.commentsUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.commentsCreateOrConnectWithoutUsersInput | Prisma.commentsCreateOrConnectWithoutUsersInput[];
    upsert?: Prisma.commentsUpsertWithWhereUniqueWithoutUsersInput | Prisma.commentsUpsertWithWhereUniqueWithoutUsersInput[];
    createMany?: Prisma.commentsCreateManyUsersInputEnvelope;
    set?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    disconnect?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    delete?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    connect?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    update?: Prisma.commentsUpdateWithWhereUniqueWithoutUsersInput | Prisma.commentsUpdateWithWhereUniqueWithoutUsersInput[];
    updateMany?: Prisma.commentsUpdateManyWithWhereWithoutUsersInput | Prisma.commentsUpdateManyWithWhereWithoutUsersInput[];
    deleteMany?: Prisma.commentsScalarWhereInput | Prisma.commentsScalarWhereInput[];
};
export type commentsUncheckedUpdateManyWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.commentsCreateWithoutUsersInput, Prisma.commentsUncheckedCreateWithoutUsersInput> | Prisma.commentsCreateWithoutUsersInput[] | Prisma.commentsUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.commentsCreateOrConnectWithoutUsersInput | Prisma.commentsCreateOrConnectWithoutUsersInput[];
    upsert?: Prisma.commentsUpsertWithWhereUniqueWithoutUsersInput | Prisma.commentsUpsertWithWhereUniqueWithoutUsersInput[];
    createMany?: Prisma.commentsCreateManyUsersInputEnvelope;
    set?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    disconnect?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    delete?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    connect?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    update?: Prisma.commentsUpdateWithWhereUniqueWithoutUsersInput | Prisma.commentsUpdateWithWhereUniqueWithoutUsersInput[];
    updateMany?: Prisma.commentsUpdateManyWithWhereWithoutUsersInput | Prisma.commentsUpdateManyWithWhereWithoutUsersInput[];
    deleteMany?: Prisma.commentsScalarWhereInput | Prisma.commentsScalarWhereInput[];
};
export type commentsCreateNestedOneWithoutRepliesInput = {
    create?: Prisma.XOR<Prisma.commentsCreateWithoutRepliesInput, Prisma.commentsUncheckedCreateWithoutRepliesInput>;
    connectOrCreate?: Prisma.commentsCreateOrConnectWithoutRepliesInput;
    connect?: Prisma.commentsWhereUniqueInput;
};
export type commentsCreateNestedManyWithoutParentInput = {
    create?: Prisma.XOR<Prisma.commentsCreateWithoutParentInput, Prisma.commentsUncheckedCreateWithoutParentInput> | Prisma.commentsCreateWithoutParentInput[] | Prisma.commentsUncheckedCreateWithoutParentInput[];
    connectOrCreate?: Prisma.commentsCreateOrConnectWithoutParentInput | Prisma.commentsCreateOrConnectWithoutParentInput[];
    createMany?: Prisma.commentsCreateManyParentInputEnvelope;
    connect?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
};
export type commentsUncheckedCreateNestedManyWithoutParentInput = {
    create?: Prisma.XOR<Prisma.commentsCreateWithoutParentInput, Prisma.commentsUncheckedCreateWithoutParentInput> | Prisma.commentsCreateWithoutParentInput[] | Prisma.commentsUncheckedCreateWithoutParentInput[];
    connectOrCreate?: Prisma.commentsCreateOrConnectWithoutParentInput | Prisma.commentsCreateOrConnectWithoutParentInput[];
    createMany?: Prisma.commentsCreateManyParentInputEnvelope;
    connect?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
};
export type commentsUpdateOneWithoutRepliesNestedInput = {
    create?: Prisma.XOR<Prisma.commentsCreateWithoutRepliesInput, Prisma.commentsUncheckedCreateWithoutRepliesInput>;
    connectOrCreate?: Prisma.commentsCreateOrConnectWithoutRepliesInput;
    upsert?: Prisma.commentsUpsertWithoutRepliesInput;
    disconnect?: Prisma.commentsWhereInput | boolean;
    delete?: Prisma.commentsWhereInput | boolean;
    connect?: Prisma.commentsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.commentsUpdateToOneWithWhereWithoutRepliesInput, Prisma.commentsUpdateWithoutRepliesInput>, Prisma.commentsUncheckedUpdateWithoutRepliesInput>;
};
export type commentsUpdateManyWithoutParentNestedInput = {
    create?: Prisma.XOR<Prisma.commentsCreateWithoutParentInput, Prisma.commentsUncheckedCreateWithoutParentInput> | Prisma.commentsCreateWithoutParentInput[] | Prisma.commentsUncheckedCreateWithoutParentInput[];
    connectOrCreate?: Prisma.commentsCreateOrConnectWithoutParentInput | Prisma.commentsCreateOrConnectWithoutParentInput[];
    upsert?: Prisma.commentsUpsertWithWhereUniqueWithoutParentInput | Prisma.commentsUpsertWithWhereUniqueWithoutParentInput[];
    createMany?: Prisma.commentsCreateManyParentInputEnvelope;
    set?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    disconnect?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    delete?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    connect?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    update?: Prisma.commentsUpdateWithWhereUniqueWithoutParentInput | Prisma.commentsUpdateWithWhereUniqueWithoutParentInput[];
    updateMany?: Prisma.commentsUpdateManyWithWhereWithoutParentInput | Prisma.commentsUpdateManyWithWhereWithoutParentInput[];
    deleteMany?: Prisma.commentsScalarWhereInput | Prisma.commentsScalarWhereInput[];
};
export type commentsUncheckedUpdateManyWithoutParentNestedInput = {
    create?: Prisma.XOR<Prisma.commentsCreateWithoutParentInput, Prisma.commentsUncheckedCreateWithoutParentInput> | Prisma.commentsCreateWithoutParentInput[] | Prisma.commentsUncheckedCreateWithoutParentInput[];
    connectOrCreate?: Prisma.commentsCreateOrConnectWithoutParentInput | Prisma.commentsCreateOrConnectWithoutParentInput[];
    upsert?: Prisma.commentsUpsertWithWhereUniqueWithoutParentInput | Prisma.commentsUpsertWithWhereUniqueWithoutParentInput[];
    createMany?: Prisma.commentsCreateManyParentInputEnvelope;
    set?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    disconnect?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    delete?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    connect?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    update?: Prisma.commentsUpdateWithWhereUniqueWithoutParentInput | Prisma.commentsUpdateWithWhereUniqueWithoutParentInput[];
    updateMany?: Prisma.commentsUpdateManyWithWhereWithoutParentInput | Prisma.commentsUpdateManyWithWhereWithoutParentInput[];
    deleteMany?: Prisma.commentsScalarWhereInput | Prisma.commentsScalarWhereInput[];
};
export type commentsCreateNestedOneWithoutNotificationsInput = {
    create?: Prisma.XOR<Prisma.commentsCreateWithoutNotificationsInput, Prisma.commentsUncheckedCreateWithoutNotificationsInput>;
    connectOrCreate?: Prisma.commentsCreateOrConnectWithoutNotificationsInput;
    connect?: Prisma.commentsWhereUniqueInput;
};
export type commentsUpdateOneWithoutNotificationsNestedInput = {
    create?: Prisma.XOR<Prisma.commentsCreateWithoutNotificationsInput, Prisma.commentsUncheckedCreateWithoutNotificationsInput>;
    connectOrCreate?: Prisma.commentsCreateOrConnectWithoutNotificationsInput;
    upsert?: Prisma.commentsUpsertWithoutNotificationsInput;
    disconnect?: Prisma.commentsWhereInput | boolean;
    delete?: Prisma.commentsWhereInput | boolean;
    connect?: Prisma.commentsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.commentsUpdateToOneWithWhereWithoutNotificationsInput, Prisma.commentsUpdateWithoutNotificationsInput>, Prisma.commentsUncheckedUpdateWithoutNotificationsInput>;
};
export type commentsCreateWithoutStoriesInput = {
    id: string;
    content: string;
    created_at?: Date | string;
    users: Prisma.usersCreateNestedOneWithoutCommentsInput;
    parent?: Prisma.commentsCreateNestedOneWithoutRepliesInput;
    replies?: Prisma.commentsCreateNestedManyWithoutParentInput;
    notifications?: Prisma.notificationsCreateNestedManyWithoutCommentsInput;
};
export type commentsUncheckedCreateWithoutStoriesInput = {
    id: string;
    user_id: number;
    parent_id?: string | null;
    content: string;
    created_at?: Date | string;
    replies?: Prisma.commentsUncheckedCreateNestedManyWithoutParentInput;
    notifications?: Prisma.notificationsUncheckedCreateNestedManyWithoutCommentsInput;
};
export type commentsCreateOrConnectWithoutStoriesInput = {
    where: Prisma.commentsWhereUniqueInput;
    create: Prisma.XOR<Prisma.commentsCreateWithoutStoriesInput, Prisma.commentsUncheckedCreateWithoutStoriesInput>;
};
export type commentsCreateManyStoriesInputEnvelope = {
    data: Prisma.commentsCreateManyStoriesInput | Prisma.commentsCreateManyStoriesInput[];
    skipDuplicates?: boolean;
};
export type commentsUpsertWithWhereUniqueWithoutStoriesInput = {
    where: Prisma.commentsWhereUniqueInput;
    update: Prisma.XOR<Prisma.commentsUpdateWithoutStoriesInput, Prisma.commentsUncheckedUpdateWithoutStoriesInput>;
    create: Prisma.XOR<Prisma.commentsCreateWithoutStoriesInput, Prisma.commentsUncheckedCreateWithoutStoriesInput>;
};
export type commentsUpdateWithWhereUniqueWithoutStoriesInput = {
    where: Prisma.commentsWhereUniqueInput;
    data: Prisma.XOR<Prisma.commentsUpdateWithoutStoriesInput, Prisma.commentsUncheckedUpdateWithoutStoriesInput>;
};
export type commentsUpdateManyWithWhereWithoutStoriesInput = {
    where: Prisma.commentsScalarWhereInput;
    data: Prisma.XOR<Prisma.commentsUpdateManyMutationInput, Prisma.commentsUncheckedUpdateManyWithoutStoriesInput>;
};
export type commentsScalarWhereInput = {
    AND?: Prisma.commentsScalarWhereInput | Prisma.commentsScalarWhereInput[];
    OR?: Prisma.commentsScalarWhereInput[];
    NOT?: Prisma.commentsScalarWhereInput | Prisma.commentsScalarWhereInput[];
    id?: Prisma.StringFilter<"comments"> | string;
    user_id?: Prisma.IntFilter<"comments"> | number;
    story_id?: Prisma.StringFilter<"comments"> | string;
    parent_id?: Prisma.StringNullableFilter<"comments"> | string | null;
    content?: Prisma.StringFilter<"comments"> | string;
    created_at?: Prisma.DateTimeFilter<"comments"> | Date | string;
};
export type commentsCreateWithoutUsersInput = {
    id: string;
    content: string;
    created_at?: Date | string;
    stories: Prisma.storiesCreateNestedOneWithoutCommentsInput;
    parent?: Prisma.commentsCreateNestedOneWithoutRepliesInput;
    replies?: Prisma.commentsCreateNestedManyWithoutParentInput;
    notifications?: Prisma.notificationsCreateNestedManyWithoutCommentsInput;
};
export type commentsUncheckedCreateWithoutUsersInput = {
    id: string;
    story_id: string;
    parent_id?: string | null;
    content: string;
    created_at?: Date | string;
    replies?: Prisma.commentsUncheckedCreateNestedManyWithoutParentInput;
    notifications?: Prisma.notificationsUncheckedCreateNestedManyWithoutCommentsInput;
};
export type commentsCreateOrConnectWithoutUsersInput = {
    where: Prisma.commentsWhereUniqueInput;
    create: Prisma.XOR<Prisma.commentsCreateWithoutUsersInput, Prisma.commentsUncheckedCreateWithoutUsersInput>;
};
export type commentsCreateManyUsersInputEnvelope = {
    data: Prisma.commentsCreateManyUsersInput | Prisma.commentsCreateManyUsersInput[];
    skipDuplicates?: boolean;
};
export type commentsUpsertWithWhereUniqueWithoutUsersInput = {
    where: Prisma.commentsWhereUniqueInput;
    update: Prisma.XOR<Prisma.commentsUpdateWithoutUsersInput, Prisma.commentsUncheckedUpdateWithoutUsersInput>;
    create: Prisma.XOR<Prisma.commentsCreateWithoutUsersInput, Prisma.commentsUncheckedCreateWithoutUsersInput>;
};
export type commentsUpdateWithWhereUniqueWithoutUsersInput = {
    where: Prisma.commentsWhereUniqueInput;
    data: Prisma.XOR<Prisma.commentsUpdateWithoutUsersInput, Prisma.commentsUncheckedUpdateWithoutUsersInput>;
};
export type commentsUpdateManyWithWhereWithoutUsersInput = {
    where: Prisma.commentsScalarWhereInput;
    data: Prisma.XOR<Prisma.commentsUpdateManyMutationInput, Prisma.commentsUncheckedUpdateManyWithoutUsersInput>;
};
export type commentsCreateWithoutRepliesInput = {
    id: string;
    content: string;
    created_at?: Date | string;
    users: Prisma.usersCreateNestedOneWithoutCommentsInput;
    stories: Prisma.storiesCreateNestedOneWithoutCommentsInput;
    parent?: Prisma.commentsCreateNestedOneWithoutRepliesInput;
    notifications?: Prisma.notificationsCreateNestedManyWithoutCommentsInput;
};
export type commentsUncheckedCreateWithoutRepliesInput = {
    id: string;
    user_id: number;
    story_id: string;
    parent_id?: string | null;
    content: string;
    created_at?: Date | string;
    notifications?: Prisma.notificationsUncheckedCreateNestedManyWithoutCommentsInput;
};
export type commentsCreateOrConnectWithoutRepliesInput = {
    where: Prisma.commentsWhereUniqueInput;
    create: Prisma.XOR<Prisma.commentsCreateWithoutRepliesInput, Prisma.commentsUncheckedCreateWithoutRepliesInput>;
};
export type commentsCreateWithoutParentInput = {
    id: string;
    content: string;
    created_at?: Date | string;
    users: Prisma.usersCreateNestedOneWithoutCommentsInput;
    stories: Prisma.storiesCreateNestedOneWithoutCommentsInput;
    replies?: Prisma.commentsCreateNestedManyWithoutParentInput;
    notifications?: Prisma.notificationsCreateNestedManyWithoutCommentsInput;
};
export type commentsUncheckedCreateWithoutParentInput = {
    id: string;
    user_id: number;
    story_id: string;
    content: string;
    created_at?: Date | string;
    replies?: Prisma.commentsUncheckedCreateNestedManyWithoutParentInput;
    notifications?: Prisma.notificationsUncheckedCreateNestedManyWithoutCommentsInput;
};
export type commentsCreateOrConnectWithoutParentInput = {
    where: Prisma.commentsWhereUniqueInput;
    create: Prisma.XOR<Prisma.commentsCreateWithoutParentInput, Prisma.commentsUncheckedCreateWithoutParentInput>;
};
export type commentsCreateManyParentInputEnvelope = {
    data: Prisma.commentsCreateManyParentInput | Prisma.commentsCreateManyParentInput[];
    skipDuplicates?: boolean;
};
export type commentsUpsertWithoutRepliesInput = {
    update: Prisma.XOR<Prisma.commentsUpdateWithoutRepliesInput, Prisma.commentsUncheckedUpdateWithoutRepliesInput>;
    create: Prisma.XOR<Prisma.commentsCreateWithoutRepliesInput, Prisma.commentsUncheckedCreateWithoutRepliesInput>;
    where?: Prisma.commentsWhereInput;
};
export type commentsUpdateToOneWithWhereWithoutRepliesInput = {
    where?: Prisma.commentsWhereInput;
    data: Prisma.XOR<Prisma.commentsUpdateWithoutRepliesInput, Prisma.commentsUncheckedUpdateWithoutRepliesInput>;
};
export type commentsUpdateWithoutRepliesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    users?: Prisma.usersUpdateOneRequiredWithoutCommentsNestedInput;
    stories?: Prisma.storiesUpdateOneRequiredWithoutCommentsNestedInput;
    parent?: Prisma.commentsUpdateOneWithoutRepliesNestedInput;
    notifications?: Prisma.notificationsUpdateManyWithoutCommentsNestedInput;
};
export type commentsUncheckedUpdateWithoutRepliesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.IntFieldUpdateOperationsInput | number;
    story_id?: Prisma.StringFieldUpdateOperationsInput | string;
    parent_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    notifications?: Prisma.notificationsUncheckedUpdateManyWithoutCommentsNestedInput;
};
export type commentsUpsertWithWhereUniqueWithoutParentInput = {
    where: Prisma.commentsWhereUniqueInput;
    update: Prisma.XOR<Prisma.commentsUpdateWithoutParentInput, Prisma.commentsUncheckedUpdateWithoutParentInput>;
    create: Prisma.XOR<Prisma.commentsCreateWithoutParentInput, Prisma.commentsUncheckedCreateWithoutParentInput>;
};
export type commentsUpdateWithWhereUniqueWithoutParentInput = {
    where: Prisma.commentsWhereUniqueInput;
    data: Prisma.XOR<Prisma.commentsUpdateWithoutParentInput, Prisma.commentsUncheckedUpdateWithoutParentInput>;
};
export type commentsUpdateManyWithWhereWithoutParentInput = {
    where: Prisma.commentsScalarWhereInput;
    data: Prisma.XOR<Prisma.commentsUpdateManyMutationInput, Prisma.commentsUncheckedUpdateManyWithoutParentInput>;
};
export type commentsCreateWithoutNotificationsInput = {
    id: string;
    content: string;
    created_at?: Date | string;
    users: Prisma.usersCreateNestedOneWithoutCommentsInput;
    stories: Prisma.storiesCreateNestedOneWithoutCommentsInput;
    parent?: Prisma.commentsCreateNestedOneWithoutRepliesInput;
    replies?: Prisma.commentsCreateNestedManyWithoutParentInput;
};
export type commentsUncheckedCreateWithoutNotificationsInput = {
    id: string;
    user_id: number;
    story_id: string;
    parent_id?: string | null;
    content: string;
    created_at?: Date | string;
    replies?: Prisma.commentsUncheckedCreateNestedManyWithoutParentInput;
};
export type commentsCreateOrConnectWithoutNotificationsInput = {
    where: Prisma.commentsWhereUniqueInput;
    create: Prisma.XOR<Prisma.commentsCreateWithoutNotificationsInput, Prisma.commentsUncheckedCreateWithoutNotificationsInput>;
};
export type commentsUpsertWithoutNotificationsInput = {
    update: Prisma.XOR<Prisma.commentsUpdateWithoutNotificationsInput, Prisma.commentsUncheckedUpdateWithoutNotificationsInput>;
    create: Prisma.XOR<Prisma.commentsCreateWithoutNotificationsInput, Prisma.commentsUncheckedCreateWithoutNotificationsInput>;
    where?: Prisma.commentsWhereInput;
};
export type commentsUpdateToOneWithWhereWithoutNotificationsInput = {
    where?: Prisma.commentsWhereInput;
    data: Prisma.XOR<Prisma.commentsUpdateWithoutNotificationsInput, Prisma.commentsUncheckedUpdateWithoutNotificationsInput>;
};
export type commentsUpdateWithoutNotificationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    users?: Prisma.usersUpdateOneRequiredWithoutCommentsNestedInput;
    stories?: Prisma.storiesUpdateOneRequiredWithoutCommentsNestedInput;
    parent?: Prisma.commentsUpdateOneWithoutRepliesNestedInput;
    replies?: Prisma.commentsUpdateManyWithoutParentNestedInput;
};
export type commentsUncheckedUpdateWithoutNotificationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.IntFieldUpdateOperationsInput | number;
    story_id?: Prisma.StringFieldUpdateOperationsInput | string;
    parent_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    replies?: Prisma.commentsUncheckedUpdateManyWithoutParentNestedInput;
};
export type commentsCreateManyStoriesInput = {
    id: string;
    user_id: number;
    parent_id?: string | null;
    content: string;
    created_at?: Date | string;
};
export type commentsUpdateWithoutStoriesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    users?: Prisma.usersUpdateOneRequiredWithoutCommentsNestedInput;
    parent?: Prisma.commentsUpdateOneWithoutRepliesNestedInput;
    replies?: Prisma.commentsUpdateManyWithoutParentNestedInput;
    notifications?: Prisma.notificationsUpdateManyWithoutCommentsNestedInput;
};
export type commentsUncheckedUpdateWithoutStoriesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.IntFieldUpdateOperationsInput | number;
    parent_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    replies?: Prisma.commentsUncheckedUpdateManyWithoutParentNestedInput;
    notifications?: Prisma.notificationsUncheckedUpdateManyWithoutCommentsNestedInput;
};
export type commentsUncheckedUpdateManyWithoutStoriesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.IntFieldUpdateOperationsInput | number;
    parent_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type commentsCreateManyUsersInput = {
    id: string;
    story_id: string;
    parent_id?: string | null;
    content: string;
    created_at?: Date | string;
};
export type commentsUpdateWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    stories?: Prisma.storiesUpdateOneRequiredWithoutCommentsNestedInput;
    parent?: Prisma.commentsUpdateOneWithoutRepliesNestedInput;
    replies?: Prisma.commentsUpdateManyWithoutParentNestedInput;
    notifications?: Prisma.notificationsUpdateManyWithoutCommentsNestedInput;
};
export type commentsUncheckedUpdateWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    story_id?: Prisma.StringFieldUpdateOperationsInput | string;
    parent_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    replies?: Prisma.commentsUncheckedUpdateManyWithoutParentNestedInput;
    notifications?: Prisma.notificationsUncheckedUpdateManyWithoutCommentsNestedInput;
};
export type commentsUncheckedUpdateManyWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    story_id?: Prisma.StringFieldUpdateOperationsInput | string;
    parent_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type commentsCreateManyParentInput = {
    id: string;
    user_id: number;
    story_id: string;
    content: string;
    created_at?: Date | string;
};
export type commentsUpdateWithoutParentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    users?: Prisma.usersUpdateOneRequiredWithoutCommentsNestedInput;
    stories?: Prisma.storiesUpdateOneRequiredWithoutCommentsNestedInput;
    replies?: Prisma.commentsUpdateManyWithoutParentNestedInput;
    notifications?: Prisma.notificationsUpdateManyWithoutCommentsNestedInput;
};
export type commentsUncheckedUpdateWithoutParentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.IntFieldUpdateOperationsInput | number;
    story_id?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    replies?: Prisma.commentsUncheckedUpdateManyWithoutParentNestedInput;
    notifications?: Prisma.notificationsUncheckedUpdateManyWithoutCommentsNestedInput;
};
export type commentsUncheckedUpdateManyWithoutParentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.IntFieldUpdateOperationsInput | number;
    story_id?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CommentsCountOutputType = {
    replies: number;
    notifications: number;
};
export type CommentsCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    replies?: boolean | CommentsCountOutputTypeCountRepliesArgs;
    notifications?: boolean | CommentsCountOutputTypeCountNotificationsArgs;
};
export type CommentsCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CommentsCountOutputTypeSelect<ExtArgs> | null;
};
export type CommentsCountOutputTypeCountRepliesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.commentsWhereInput;
};
export type CommentsCountOutputTypeCountNotificationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.notificationsWhereInput;
};
export type commentsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    user_id?: boolean;
    story_id?: boolean;
    parent_id?: boolean;
    content?: boolean;
    created_at?: boolean;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
    stories?: boolean | Prisma.storiesDefaultArgs<ExtArgs>;
    parent?: boolean | Prisma.comments$parentArgs<ExtArgs>;
    replies?: boolean | Prisma.comments$repliesArgs<ExtArgs>;
    notifications?: boolean | Prisma.comments$notificationsArgs<ExtArgs>;
    _count?: boolean | Prisma.CommentsCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["comments"]>;
export type commentsSelectScalar = {
    id?: boolean;
    user_id?: boolean;
    story_id?: boolean;
    parent_id?: boolean;
    content?: boolean;
    created_at?: boolean;
};
export type commentsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "user_id" | "story_id" | "parent_id" | "content" | "created_at", ExtArgs["result"]["comments"]>;
export type commentsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
    stories?: boolean | Prisma.storiesDefaultArgs<ExtArgs>;
    parent?: boolean | Prisma.comments$parentArgs<ExtArgs>;
    replies?: boolean | Prisma.comments$repliesArgs<ExtArgs>;
    notifications?: boolean | Prisma.comments$notificationsArgs<ExtArgs>;
    _count?: boolean | Prisma.CommentsCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $commentsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "comments";
    objects: {
        users: Prisma.$usersPayload<ExtArgs>;
        stories: Prisma.$storiesPayload<ExtArgs>;
        parent: Prisma.$commentsPayload<ExtArgs> | null;
        replies: Prisma.$commentsPayload<ExtArgs>[];
        notifications: Prisma.$notificationsPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        user_id: number;
        story_id: string;
        parent_id: string | null;
        content: string;
        created_at: Date;
    }, ExtArgs["result"]["comments"]>;
    composites: {};
};
export type commentsGetPayload<S extends boolean | null | undefined | commentsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$commentsPayload, S>;
export type commentsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<commentsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: CommentsCountAggregateInputType | true;
};
export interface commentsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['comments'];
        meta: {
            name: 'comments';
        };
    };
    findUnique<T extends commentsFindUniqueArgs>(args: Prisma.SelectSubset<T, commentsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__commentsClient<runtime.Types.Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends commentsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, commentsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__commentsClient<runtime.Types.Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends commentsFindFirstArgs>(args?: Prisma.SelectSubset<T, commentsFindFirstArgs<ExtArgs>>): Prisma.Prisma__commentsClient<runtime.Types.Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends commentsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, commentsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__commentsClient<runtime.Types.Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends commentsFindManyArgs>(args?: Prisma.SelectSubset<T, commentsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends commentsCreateArgs>(args: Prisma.SelectSubset<T, commentsCreateArgs<ExtArgs>>): Prisma.Prisma__commentsClient<runtime.Types.Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends commentsCreateManyArgs>(args?: Prisma.SelectSubset<T, commentsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    delete<T extends commentsDeleteArgs>(args: Prisma.SelectSubset<T, commentsDeleteArgs<ExtArgs>>): Prisma.Prisma__commentsClient<runtime.Types.Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends commentsUpdateArgs>(args: Prisma.SelectSubset<T, commentsUpdateArgs<ExtArgs>>): Prisma.Prisma__commentsClient<runtime.Types.Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends commentsDeleteManyArgs>(args?: Prisma.SelectSubset<T, commentsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends commentsUpdateManyArgs>(args: Prisma.SelectSubset<T, commentsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    upsert<T extends commentsUpsertArgs>(args: Prisma.SelectSubset<T, commentsUpsertArgs<ExtArgs>>): Prisma.Prisma__commentsClient<runtime.Types.Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends commentsCountArgs>(args?: Prisma.Subset<T, commentsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], CommentsCountAggregateOutputType> : number>;
    aggregate<T extends CommentsAggregateArgs>(args: Prisma.Subset<T, CommentsAggregateArgs>): Prisma.PrismaPromise<GetCommentsAggregateType<T>>;
    groupBy<T extends commentsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: commentsGroupByArgs['orderBy'];
    } : {
        orderBy?: commentsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, commentsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCommentsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: commentsFieldRefs;
}
export interface Prisma__commentsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    users<T extends Prisma.usersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.usersDefaultArgs<ExtArgs>>): Prisma.Prisma__usersClient<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    stories<T extends Prisma.storiesDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.storiesDefaultArgs<ExtArgs>>): Prisma.Prisma__storiesClient<runtime.Types.Result.GetResult<Prisma.$storiesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    parent<T extends Prisma.comments$parentArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.comments$parentArgs<ExtArgs>>): Prisma.Prisma__commentsClient<runtime.Types.Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    replies<T extends Prisma.comments$repliesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.comments$repliesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    notifications<T extends Prisma.comments$notificationsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.comments$notificationsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface commentsFieldRefs {
    readonly id: Prisma.FieldRef<"comments", 'String'>;
    readonly user_id: Prisma.FieldRef<"comments", 'Int'>;
    readonly story_id: Prisma.FieldRef<"comments", 'String'>;
    readonly parent_id: Prisma.FieldRef<"comments", 'String'>;
    readonly content: Prisma.FieldRef<"comments", 'String'>;
    readonly created_at: Prisma.FieldRef<"comments", 'DateTime'>;
}
export type commentsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.commentsSelect<ExtArgs> | null;
    omit?: Prisma.commentsOmit<ExtArgs> | null;
    include?: Prisma.commentsInclude<ExtArgs> | null;
    where: Prisma.commentsWhereUniqueInput;
};
export type commentsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.commentsSelect<ExtArgs> | null;
    omit?: Prisma.commentsOmit<ExtArgs> | null;
    include?: Prisma.commentsInclude<ExtArgs> | null;
    where: Prisma.commentsWhereUniqueInput;
};
export type commentsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type commentsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type commentsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type commentsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.commentsSelect<ExtArgs> | null;
    omit?: Prisma.commentsOmit<ExtArgs> | null;
    include?: Prisma.commentsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.commentsCreateInput, Prisma.commentsUncheckedCreateInput>;
};
export type commentsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.commentsCreateManyInput | Prisma.commentsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type commentsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.commentsSelect<ExtArgs> | null;
    omit?: Prisma.commentsOmit<ExtArgs> | null;
    include?: Prisma.commentsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.commentsUpdateInput, Prisma.commentsUncheckedUpdateInput>;
    where: Prisma.commentsWhereUniqueInput;
};
export type commentsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.commentsUpdateManyMutationInput, Prisma.commentsUncheckedUpdateManyInput>;
    where?: Prisma.commentsWhereInput;
    limit?: number;
};
export type commentsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.commentsSelect<ExtArgs> | null;
    omit?: Prisma.commentsOmit<ExtArgs> | null;
    include?: Prisma.commentsInclude<ExtArgs> | null;
    where: Prisma.commentsWhereUniqueInput;
    create: Prisma.XOR<Prisma.commentsCreateInput, Prisma.commentsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.commentsUpdateInput, Prisma.commentsUncheckedUpdateInput>;
};
export type commentsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.commentsSelect<ExtArgs> | null;
    omit?: Prisma.commentsOmit<ExtArgs> | null;
    include?: Prisma.commentsInclude<ExtArgs> | null;
    where: Prisma.commentsWhereUniqueInput;
};
export type commentsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.commentsWhereInput;
    limit?: number;
};
export type comments$parentArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.commentsSelect<ExtArgs> | null;
    omit?: Prisma.commentsOmit<ExtArgs> | null;
    include?: Prisma.commentsInclude<ExtArgs> | null;
    where?: Prisma.commentsWhereInput;
};
export type comments$repliesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type comments$notificationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type commentsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.commentsSelect<ExtArgs> | null;
    omit?: Prisma.commentsOmit<ExtArgs> | null;
    include?: Prisma.commentsInclude<ExtArgs> | null;
};
