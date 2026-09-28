import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type bookmarksModel = runtime.Types.Result.DefaultSelection<Prisma.$bookmarksPayload>;
export type AggregateBookmarks = {
    _count: BookmarksCountAggregateOutputType | null;
    _avg: BookmarksAvgAggregateOutputType | null;
    _sum: BookmarksSumAggregateOutputType | null;
    _min: BookmarksMinAggregateOutputType | null;
    _max: BookmarksMaxAggregateOutputType | null;
};
export type BookmarksAvgAggregateOutputType = {
    user_id: number | null;
};
export type BookmarksSumAggregateOutputType = {
    user_id: number | null;
};
export type BookmarksMinAggregateOutputType = {
    id: string | null;
    user_id: number | null;
    created_at: Date | null;
    last_updated: Date | null;
    story_id: string | null;
};
export type BookmarksMaxAggregateOutputType = {
    id: string | null;
    user_id: number | null;
    created_at: Date | null;
    last_updated: Date | null;
    story_id: string | null;
};
export type BookmarksCountAggregateOutputType = {
    id: number;
    user_id: number;
    created_at: number;
    last_updated: number;
    story_id: number;
    _all: number;
};
export type BookmarksAvgAggregateInputType = {
    user_id?: true;
};
export type BookmarksSumAggregateInputType = {
    user_id?: true;
};
export type BookmarksMinAggregateInputType = {
    id?: true;
    user_id?: true;
    created_at?: true;
    last_updated?: true;
    story_id?: true;
};
export type BookmarksMaxAggregateInputType = {
    id?: true;
    user_id?: true;
    created_at?: true;
    last_updated?: true;
    story_id?: true;
};
export type BookmarksCountAggregateInputType = {
    id?: true;
    user_id?: true;
    created_at?: true;
    last_updated?: true;
    story_id?: true;
    _all?: true;
};
export type BookmarksAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.bookmarksWhereInput;
    orderBy?: Prisma.bookmarksOrderByWithRelationInput | Prisma.bookmarksOrderByWithRelationInput[];
    cursor?: Prisma.bookmarksWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | BookmarksCountAggregateInputType;
    _avg?: BookmarksAvgAggregateInputType;
    _sum?: BookmarksSumAggregateInputType;
    _min?: BookmarksMinAggregateInputType;
    _max?: BookmarksMaxAggregateInputType;
};
export type GetBookmarksAggregateType<T extends BookmarksAggregateArgs> = {
    [P in keyof T & keyof AggregateBookmarks]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateBookmarks[P]> : Prisma.GetScalarType<T[P], AggregateBookmarks[P]>;
};
export type bookmarksGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.bookmarksWhereInput;
    orderBy?: Prisma.bookmarksOrderByWithAggregationInput | Prisma.bookmarksOrderByWithAggregationInput[];
    by: Prisma.BookmarksScalarFieldEnum[] | Prisma.BookmarksScalarFieldEnum;
    having?: Prisma.bookmarksScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: BookmarksCountAggregateInputType | true;
    _avg?: BookmarksAvgAggregateInputType;
    _sum?: BookmarksSumAggregateInputType;
    _min?: BookmarksMinAggregateInputType;
    _max?: BookmarksMaxAggregateInputType;
};
export type BookmarksGroupByOutputType = {
    id: string;
    user_id: number;
    created_at: Date;
    last_updated: Date;
    story_id: string;
    _count: BookmarksCountAggregateOutputType | null;
    _avg: BookmarksAvgAggregateOutputType | null;
    _sum: BookmarksSumAggregateOutputType | null;
    _min: BookmarksMinAggregateOutputType | null;
    _max: BookmarksMaxAggregateOutputType | null;
};
export type GetBookmarksGroupByPayload<T extends bookmarksGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<BookmarksGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof BookmarksGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], BookmarksGroupByOutputType[P]> : Prisma.GetScalarType<T[P], BookmarksGroupByOutputType[P]>;
}>>;
export type bookmarksWhereInput = {
    AND?: Prisma.bookmarksWhereInput | Prisma.bookmarksWhereInput[];
    OR?: Prisma.bookmarksWhereInput[];
    NOT?: Prisma.bookmarksWhereInput | Prisma.bookmarksWhereInput[];
    id?: Prisma.StringFilter<"bookmarks"> | string;
    user_id?: Prisma.IntFilter<"bookmarks"> | number;
    created_at?: Prisma.DateTimeFilter<"bookmarks"> | Date | string;
    last_updated?: Prisma.DateTimeFilter<"bookmarks"> | Date | string;
    story_id?: Prisma.StringFilter<"bookmarks"> | string;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
    stories?: Prisma.XOR<Prisma.StoriesScalarRelationFilter, Prisma.storiesWhereInput>;
};
export type bookmarksOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    last_updated?: Prisma.SortOrder;
    story_id?: Prisma.SortOrder;
    users?: Prisma.usersOrderByWithRelationInput;
    stories?: Prisma.storiesOrderByWithRelationInput;
    _relevance?: Prisma.bookmarksOrderByRelevanceInput;
};
export type bookmarksWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    user_id_story_id?: Prisma.bookmarksUser_idStory_idCompoundUniqueInput;
    AND?: Prisma.bookmarksWhereInput | Prisma.bookmarksWhereInput[];
    OR?: Prisma.bookmarksWhereInput[];
    NOT?: Prisma.bookmarksWhereInput | Prisma.bookmarksWhereInput[];
    user_id?: Prisma.IntFilter<"bookmarks"> | number;
    created_at?: Prisma.DateTimeFilter<"bookmarks"> | Date | string;
    last_updated?: Prisma.DateTimeFilter<"bookmarks"> | Date | string;
    story_id?: Prisma.StringFilter<"bookmarks"> | string;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
    stories?: Prisma.XOR<Prisma.StoriesScalarRelationFilter, Prisma.storiesWhereInput>;
}, "id" | "user_id_story_id">;
export type bookmarksOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    last_updated?: Prisma.SortOrder;
    story_id?: Prisma.SortOrder;
    _count?: Prisma.bookmarksCountOrderByAggregateInput;
    _avg?: Prisma.bookmarksAvgOrderByAggregateInput;
    _max?: Prisma.bookmarksMaxOrderByAggregateInput;
    _min?: Prisma.bookmarksMinOrderByAggregateInput;
    _sum?: Prisma.bookmarksSumOrderByAggregateInput;
};
export type bookmarksScalarWhereWithAggregatesInput = {
    AND?: Prisma.bookmarksScalarWhereWithAggregatesInput | Prisma.bookmarksScalarWhereWithAggregatesInput[];
    OR?: Prisma.bookmarksScalarWhereWithAggregatesInput[];
    NOT?: Prisma.bookmarksScalarWhereWithAggregatesInput | Prisma.bookmarksScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"bookmarks"> | string;
    user_id?: Prisma.IntWithAggregatesFilter<"bookmarks"> | number;
    created_at?: Prisma.DateTimeWithAggregatesFilter<"bookmarks"> | Date | string;
    last_updated?: Prisma.DateTimeWithAggregatesFilter<"bookmarks"> | Date | string;
    story_id?: Prisma.StringWithAggregatesFilter<"bookmarks"> | string;
};
export type bookmarksCreateInput = {
    id: string;
    created_at?: Date | string;
    last_updated?: Date | string;
    users: Prisma.usersCreateNestedOneWithoutBookmarksInput;
    stories: Prisma.storiesCreateNestedOneWithoutBookmarksInput;
};
export type bookmarksUncheckedCreateInput = {
    id: string;
    user_id: number;
    created_at?: Date | string;
    last_updated?: Date | string;
    story_id: string;
};
export type bookmarksUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_updated?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    users?: Prisma.usersUpdateOneRequiredWithoutBookmarksNestedInput;
    stories?: Prisma.storiesUpdateOneRequiredWithoutBookmarksNestedInput;
};
export type bookmarksUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.IntFieldUpdateOperationsInput | number;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_updated?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    story_id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type bookmarksCreateManyInput = {
    id: string;
    user_id: number;
    created_at?: Date | string;
    last_updated?: Date | string;
    story_id: string;
};
export type bookmarksUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_updated?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type bookmarksUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.IntFieldUpdateOperationsInput | number;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_updated?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    story_id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type BookmarksListRelationFilter = {
    every?: Prisma.bookmarksWhereInput;
    some?: Prisma.bookmarksWhereInput;
    none?: Prisma.bookmarksWhereInput;
};
export type bookmarksOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type bookmarksOrderByRelevanceInput = {
    fields: Prisma.bookmarksOrderByRelevanceFieldEnum | Prisma.bookmarksOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type bookmarksUser_idStory_idCompoundUniqueInput = {
    user_id: number;
    story_id: string;
};
export type bookmarksCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    last_updated?: Prisma.SortOrder;
    story_id?: Prisma.SortOrder;
};
export type bookmarksAvgOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
};
export type bookmarksMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    last_updated?: Prisma.SortOrder;
    story_id?: Prisma.SortOrder;
};
export type bookmarksMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    last_updated?: Prisma.SortOrder;
    story_id?: Prisma.SortOrder;
};
export type bookmarksSumOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
};
export type bookmarksCreateNestedManyWithoutStoriesInput = {
    create?: Prisma.XOR<Prisma.bookmarksCreateWithoutStoriesInput, Prisma.bookmarksUncheckedCreateWithoutStoriesInput> | Prisma.bookmarksCreateWithoutStoriesInput[] | Prisma.bookmarksUncheckedCreateWithoutStoriesInput[];
    connectOrCreate?: Prisma.bookmarksCreateOrConnectWithoutStoriesInput | Prisma.bookmarksCreateOrConnectWithoutStoriesInput[];
    createMany?: Prisma.bookmarksCreateManyStoriesInputEnvelope;
    connect?: Prisma.bookmarksWhereUniqueInput | Prisma.bookmarksWhereUniqueInput[];
};
export type bookmarksUncheckedCreateNestedManyWithoutStoriesInput = {
    create?: Prisma.XOR<Prisma.bookmarksCreateWithoutStoriesInput, Prisma.bookmarksUncheckedCreateWithoutStoriesInput> | Prisma.bookmarksCreateWithoutStoriesInput[] | Prisma.bookmarksUncheckedCreateWithoutStoriesInput[];
    connectOrCreate?: Prisma.bookmarksCreateOrConnectWithoutStoriesInput | Prisma.bookmarksCreateOrConnectWithoutStoriesInput[];
    createMany?: Prisma.bookmarksCreateManyStoriesInputEnvelope;
    connect?: Prisma.bookmarksWhereUniqueInput | Prisma.bookmarksWhereUniqueInput[];
};
export type bookmarksUpdateManyWithoutStoriesNestedInput = {
    create?: Prisma.XOR<Prisma.bookmarksCreateWithoutStoriesInput, Prisma.bookmarksUncheckedCreateWithoutStoriesInput> | Prisma.bookmarksCreateWithoutStoriesInput[] | Prisma.bookmarksUncheckedCreateWithoutStoriesInput[];
    connectOrCreate?: Prisma.bookmarksCreateOrConnectWithoutStoriesInput | Prisma.bookmarksCreateOrConnectWithoutStoriesInput[];
    upsert?: Prisma.bookmarksUpsertWithWhereUniqueWithoutStoriesInput | Prisma.bookmarksUpsertWithWhereUniqueWithoutStoriesInput[];
    createMany?: Prisma.bookmarksCreateManyStoriesInputEnvelope;
    set?: Prisma.bookmarksWhereUniqueInput | Prisma.bookmarksWhereUniqueInput[];
    disconnect?: Prisma.bookmarksWhereUniqueInput | Prisma.bookmarksWhereUniqueInput[];
    delete?: Prisma.bookmarksWhereUniqueInput | Prisma.bookmarksWhereUniqueInput[];
    connect?: Prisma.bookmarksWhereUniqueInput | Prisma.bookmarksWhereUniqueInput[];
    update?: Prisma.bookmarksUpdateWithWhereUniqueWithoutStoriesInput | Prisma.bookmarksUpdateWithWhereUniqueWithoutStoriesInput[];
    updateMany?: Prisma.bookmarksUpdateManyWithWhereWithoutStoriesInput | Prisma.bookmarksUpdateManyWithWhereWithoutStoriesInput[];
    deleteMany?: Prisma.bookmarksScalarWhereInput | Prisma.bookmarksScalarWhereInput[];
};
export type bookmarksUncheckedUpdateManyWithoutStoriesNestedInput = {
    create?: Prisma.XOR<Prisma.bookmarksCreateWithoutStoriesInput, Prisma.bookmarksUncheckedCreateWithoutStoriesInput> | Prisma.bookmarksCreateWithoutStoriesInput[] | Prisma.bookmarksUncheckedCreateWithoutStoriesInput[];
    connectOrCreate?: Prisma.bookmarksCreateOrConnectWithoutStoriesInput | Prisma.bookmarksCreateOrConnectWithoutStoriesInput[];
    upsert?: Prisma.bookmarksUpsertWithWhereUniqueWithoutStoriesInput | Prisma.bookmarksUpsertWithWhereUniqueWithoutStoriesInput[];
    createMany?: Prisma.bookmarksCreateManyStoriesInputEnvelope;
    set?: Prisma.bookmarksWhereUniqueInput | Prisma.bookmarksWhereUniqueInput[];
    disconnect?: Prisma.bookmarksWhereUniqueInput | Prisma.bookmarksWhereUniqueInput[];
    delete?: Prisma.bookmarksWhereUniqueInput | Prisma.bookmarksWhereUniqueInput[];
    connect?: Prisma.bookmarksWhereUniqueInput | Prisma.bookmarksWhereUniqueInput[];
    update?: Prisma.bookmarksUpdateWithWhereUniqueWithoutStoriesInput | Prisma.bookmarksUpdateWithWhereUniqueWithoutStoriesInput[];
    updateMany?: Prisma.bookmarksUpdateManyWithWhereWithoutStoriesInput | Prisma.bookmarksUpdateManyWithWhereWithoutStoriesInput[];
    deleteMany?: Prisma.bookmarksScalarWhereInput | Prisma.bookmarksScalarWhereInput[];
};
export type bookmarksCreateNestedManyWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.bookmarksCreateWithoutUsersInput, Prisma.bookmarksUncheckedCreateWithoutUsersInput> | Prisma.bookmarksCreateWithoutUsersInput[] | Prisma.bookmarksUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.bookmarksCreateOrConnectWithoutUsersInput | Prisma.bookmarksCreateOrConnectWithoutUsersInput[];
    createMany?: Prisma.bookmarksCreateManyUsersInputEnvelope;
    connect?: Prisma.bookmarksWhereUniqueInput | Prisma.bookmarksWhereUniqueInput[];
};
export type bookmarksUncheckedCreateNestedManyWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.bookmarksCreateWithoutUsersInput, Prisma.bookmarksUncheckedCreateWithoutUsersInput> | Prisma.bookmarksCreateWithoutUsersInput[] | Prisma.bookmarksUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.bookmarksCreateOrConnectWithoutUsersInput | Prisma.bookmarksCreateOrConnectWithoutUsersInput[];
    createMany?: Prisma.bookmarksCreateManyUsersInputEnvelope;
    connect?: Prisma.bookmarksWhereUniqueInput | Prisma.bookmarksWhereUniqueInput[];
};
export type bookmarksUpdateManyWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.bookmarksCreateWithoutUsersInput, Prisma.bookmarksUncheckedCreateWithoutUsersInput> | Prisma.bookmarksCreateWithoutUsersInput[] | Prisma.bookmarksUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.bookmarksCreateOrConnectWithoutUsersInput | Prisma.bookmarksCreateOrConnectWithoutUsersInput[];
    upsert?: Prisma.bookmarksUpsertWithWhereUniqueWithoutUsersInput | Prisma.bookmarksUpsertWithWhereUniqueWithoutUsersInput[];
    createMany?: Prisma.bookmarksCreateManyUsersInputEnvelope;
    set?: Prisma.bookmarksWhereUniqueInput | Prisma.bookmarksWhereUniqueInput[];
    disconnect?: Prisma.bookmarksWhereUniqueInput | Prisma.bookmarksWhereUniqueInput[];
    delete?: Prisma.bookmarksWhereUniqueInput | Prisma.bookmarksWhereUniqueInput[];
    connect?: Prisma.bookmarksWhereUniqueInput | Prisma.bookmarksWhereUniqueInput[];
    update?: Prisma.bookmarksUpdateWithWhereUniqueWithoutUsersInput | Prisma.bookmarksUpdateWithWhereUniqueWithoutUsersInput[];
    updateMany?: Prisma.bookmarksUpdateManyWithWhereWithoutUsersInput | Prisma.bookmarksUpdateManyWithWhereWithoutUsersInput[];
    deleteMany?: Prisma.bookmarksScalarWhereInput | Prisma.bookmarksScalarWhereInput[];
};
export type bookmarksUncheckedUpdateManyWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.bookmarksCreateWithoutUsersInput, Prisma.bookmarksUncheckedCreateWithoutUsersInput> | Prisma.bookmarksCreateWithoutUsersInput[] | Prisma.bookmarksUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.bookmarksCreateOrConnectWithoutUsersInput | Prisma.bookmarksCreateOrConnectWithoutUsersInput[];
    upsert?: Prisma.bookmarksUpsertWithWhereUniqueWithoutUsersInput | Prisma.bookmarksUpsertWithWhereUniqueWithoutUsersInput[];
    createMany?: Prisma.bookmarksCreateManyUsersInputEnvelope;
    set?: Prisma.bookmarksWhereUniqueInput | Prisma.bookmarksWhereUniqueInput[];
    disconnect?: Prisma.bookmarksWhereUniqueInput | Prisma.bookmarksWhereUniqueInput[];
    delete?: Prisma.bookmarksWhereUniqueInput | Prisma.bookmarksWhereUniqueInput[];
    connect?: Prisma.bookmarksWhereUniqueInput | Prisma.bookmarksWhereUniqueInput[];
    update?: Prisma.bookmarksUpdateWithWhereUniqueWithoutUsersInput | Prisma.bookmarksUpdateWithWhereUniqueWithoutUsersInput[];
    updateMany?: Prisma.bookmarksUpdateManyWithWhereWithoutUsersInput | Prisma.bookmarksUpdateManyWithWhereWithoutUsersInput[];
    deleteMany?: Prisma.bookmarksScalarWhereInput | Prisma.bookmarksScalarWhereInput[];
};
export type bookmarksCreateWithoutStoriesInput = {
    id: string;
    created_at?: Date | string;
    last_updated?: Date | string;
    users: Prisma.usersCreateNestedOneWithoutBookmarksInput;
};
export type bookmarksUncheckedCreateWithoutStoriesInput = {
    id: string;
    user_id: number;
    created_at?: Date | string;
    last_updated?: Date | string;
};
export type bookmarksCreateOrConnectWithoutStoriesInput = {
    where: Prisma.bookmarksWhereUniqueInput;
    create: Prisma.XOR<Prisma.bookmarksCreateWithoutStoriesInput, Prisma.bookmarksUncheckedCreateWithoutStoriesInput>;
};
export type bookmarksCreateManyStoriesInputEnvelope = {
    data: Prisma.bookmarksCreateManyStoriesInput | Prisma.bookmarksCreateManyStoriesInput[];
    skipDuplicates?: boolean;
};
export type bookmarksUpsertWithWhereUniqueWithoutStoriesInput = {
    where: Prisma.bookmarksWhereUniqueInput;
    update: Prisma.XOR<Prisma.bookmarksUpdateWithoutStoriesInput, Prisma.bookmarksUncheckedUpdateWithoutStoriesInput>;
    create: Prisma.XOR<Prisma.bookmarksCreateWithoutStoriesInput, Prisma.bookmarksUncheckedCreateWithoutStoriesInput>;
};
export type bookmarksUpdateWithWhereUniqueWithoutStoriesInput = {
    where: Prisma.bookmarksWhereUniqueInput;
    data: Prisma.XOR<Prisma.bookmarksUpdateWithoutStoriesInput, Prisma.bookmarksUncheckedUpdateWithoutStoriesInput>;
};
export type bookmarksUpdateManyWithWhereWithoutStoriesInput = {
    where: Prisma.bookmarksScalarWhereInput;
    data: Prisma.XOR<Prisma.bookmarksUpdateManyMutationInput, Prisma.bookmarksUncheckedUpdateManyWithoutStoriesInput>;
};
export type bookmarksScalarWhereInput = {
    AND?: Prisma.bookmarksScalarWhereInput | Prisma.bookmarksScalarWhereInput[];
    OR?: Prisma.bookmarksScalarWhereInput[];
    NOT?: Prisma.bookmarksScalarWhereInput | Prisma.bookmarksScalarWhereInput[];
    id?: Prisma.StringFilter<"bookmarks"> | string;
    user_id?: Prisma.IntFilter<"bookmarks"> | number;
    created_at?: Prisma.DateTimeFilter<"bookmarks"> | Date | string;
    last_updated?: Prisma.DateTimeFilter<"bookmarks"> | Date | string;
    story_id?: Prisma.StringFilter<"bookmarks"> | string;
};
export type bookmarksCreateWithoutUsersInput = {
    id: string;
    created_at?: Date | string;
    last_updated?: Date | string;
    stories: Prisma.storiesCreateNestedOneWithoutBookmarksInput;
};
export type bookmarksUncheckedCreateWithoutUsersInput = {
    id: string;
    created_at?: Date | string;
    last_updated?: Date | string;
    story_id: string;
};
export type bookmarksCreateOrConnectWithoutUsersInput = {
    where: Prisma.bookmarksWhereUniqueInput;
    create: Prisma.XOR<Prisma.bookmarksCreateWithoutUsersInput, Prisma.bookmarksUncheckedCreateWithoutUsersInput>;
};
export type bookmarksCreateManyUsersInputEnvelope = {
    data: Prisma.bookmarksCreateManyUsersInput | Prisma.bookmarksCreateManyUsersInput[];
    skipDuplicates?: boolean;
};
export type bookmarksUpsertWithWhereUniqueWithoutUsersInput = {
    where: Prisma.bookmarksWhereUniqueInput;
    update: Prisma.XOR<Prisma.bookmarksUpdateWithoutUsersInput, Prisma.bookmarksUncheckedUpdateWithoutUsersInput>;
    create: Prisma.XOR<Prisma.bookmarksCreateWithoutUsersInput, Prisma.bookmarksUncheckedCreateWithoutUsersInput>;
};
export type bookmarksUpdateWithWhereUniqueWithoutUsersInput = {
    where: Prisma.bookmarksWhereUniqueInput;
    data: Prisma.XOR<Prisma.bookmarksUpdateWithoutUsersInput, Prisma.bookmarksUncheckedUpdateWithoutUsersInput>;
};
export type bookmarksUpdateManyWithWhereWithoutUsersInput = {
    where: Prisma.bookmarksScalarWhereInput;
    data: Prisma.XOR<Prisma.bookmarksUpdateManyMutationInput, Prisma.bookmarksUncheckedUpdateManyWithoutUsersInput>;
};
export type bookmarksCreateManyStoriesInput = {
    id: string;
    user_id: number;
    created_at?: Date | string;
    last_updated?: Date | string;
};
export type bookmarksUpdateWithoutStoriesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_updated?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    users?: Prisma.usersUpdateOneRequiredWithoutBookmarksNestedInput;
};
export type bookmarksUncheckedUpdateWithoutStoriesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.IntFieldUpdateOperationsInput | number;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_updated?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type bookmarksUncheckedUpdateManyWithoutStoriesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.IntFieldUpdateOperationsInput | number;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_updated?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type bookmarksCreateManyUsersInput = {
    id: string;
    created_at?: Date | string;
    last_updated?: Date | string;
    story_id: string;
};
export type bookmarksUpdateWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_updated?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    stories?: Prisma.storiesUpdateOneRequiredWithoutBookmarksNestedInput;
};
export type bookmarksUncheckedUpdateWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_updated?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    story_id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type bookmarksUncheckedUpdateManyWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_updated?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    story_id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type bookmarksSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    user_id?: boolean;
    created_at?: boolean;
    last_updated?: boolean;
    story_id?: boolean;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
    stories?: boolean | Prisma.storiesDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["bookmarks"]>;
export type bookmarksSelectScalar = {
    id?: boolean;
    user_id?: boolean;
    created_at?: boolean;
    last_updated?: boolean;
    story_id?: boolean;
};
export type bookmarksOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "user_id" | "created_at" | "last_updated" | "story_id", ExtArgs["result"]["bookmarks"]>;
export type bookmarksInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
    stories?: boolean | Prisma.storiesDefaultArgs<ExtArgs>;
};
export type $bookmarksPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "bookmarks";
    objects: {
        users: Prisma.$usersPayload<ExtArgs>;
        stories: Prisma.$storiesPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        user_id: number;
        created_at: Date;
        last_updated: Date;
        story_id: string;
    }, ExtArgs["result"]["bookmarks"]>;
    composites: {};
};
export type bookmarksGetPayload<S extends boolean | null | undefined | bookmarksDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$bookmarksPayload, S>;
export type bookmarksCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<bookmarksFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: BookmarksCountAggregateInputType | true;
};
export interface bookmarksDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['bookmarks'];
        meta: {
            name: 'bookmarks';
        };
    };
    findUnique<T extends bookmarksFindUniqueArgs>(args: Prisma.SelectSubset<T, bookmarksFindUniqueArgs<ExtArgs>>): Prisma.Prisma__bookmarksClient<runtime.Types.Result.GetResult<Prisma.$bookmarksPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends bookmarksFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, bookmarksFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__bookmarksClient<runtime.Types.Result.GetResult<Prisma.$bookmarksPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends bookmarksFindFirstArgs>(args?: Prisma.SelectSubset<T, bookmarksFindFirstArgs<ExtArgs>>): Prisma.Prisma__bookmarksClient<runtime.Types.Result.GetResult<Prisma.$bookmarksPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends bookmarksFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, bookmarksFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__bookmarksClient<runtime.Types.Result.GetResult<Prisma.$bookmarksPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends bookmarksFindManyArgs>(args?: Prisma.SelectSubset<T, bookmarksFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$bookmarksPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends bookmarksCreateArgs>(args: Prisma.SelectSubset<T, bookmarksCreateArgs<ExtArgs>>): Prisma.Prisma__bookmarksClient<runtime.Types.Result.GetResult<Prisma.$bookmarksPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends bookmarksCreateManyArgs>(args?: Prisma.SelectSubset<T, bookmarksCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    delete<T extends bookmarksDeleteArgs>(args: Prisma.SelectSubset<T, bookmarksDeleteArgs<ExtArgs>>): Prisma.Prisma__bookmarksClient<runtime.Types.Result.GetResult<Prisma.$bookmarksPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends bookmarksUpdateArgs>(args: Prisma.SelectSubset<T, bookmarksUpdateArgs<ExtArgs>>): Prisma.Prisma__bookmarksClient<runtime.Types.Result.GetResult<Prisma.$bookmarksPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends bookmarksDeleteManyArgs>(args?: Prisma.SelectSubset<T, bookmarksDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends bookmarksUpdateManyArgs>(args: Prisma.SelectSubset<T, bookmarksUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    upsert<T extends bookmarksUpsertArgs>(args: Prisma.SelectSubset<T, bookmarksUpsertArgs<ExtArgs>>): Prisma.Prisma__bookmarksClient<runtime.Types.Result.GetResult<Prisma.$bookmarksPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends bookmarksCountArgs>(args?: Prisma.Subset<T, bookmarksCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], BookmarksCountAggregateOutputType> : number>;
    aggregate<T extends BookmarksAggregateArgs>(args: Prisma.Subset<T, BookmarksAggregateArgs>): Prisma.PrismaPromise<GetBookmarksAggregateType<T>>;
    groupBy<T extends bookmarksGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: bookmarksGroupByArgs['orderBy'];
    } : {
        orderBy?: bookmarksGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, bookmarksGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBookmarksGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: bookmarksFieldRefs;
}
export interface Prisma__bookmarksClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    users<T extends Prisma.usersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.usersDefaultArgs<ExtArgs>>): Prisma.Prisma__usersClient<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    stories<T extends Prisma.storiesDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.storiesDefaultArgs<ExtArgs>>): Prisma.Prisma__storiesClient<runtime.Types.Result.GetResult<Prisma.$storiesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface bookmarksFieldRefs {
    readonly id: Prisma.FieldRef<"bookmarks", 'String'>;
    readonly user_id: Prisma.FieldRef<"bookmarks", 'Int'>;
    readonly created_at: Prisma.FieldRef<"bookmarks", 'DateTime'>;
    readonly last_updated: Prisma.FieldRef<"bookmarks", 'DateTime'>;
    readonly story_id: Prisma.FieldRef<"bookmarks", 'String'>;
}
export type bookmarksFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.bookmarksSelect<ExtArgs> | null;
    omit?: Prisma.bookmarksOmit<ExtArgs> | null;
    include?: Prisma.bookmarksInclude<ExtArgs> | null;
    where: Prisma.bookmarksWhereUniqueInput;
};
export type bookmarksFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.bookmarksSelect<ExtArgs> | null;
    omit?: Prisma.bookmarksOmit<ExtArgs> | null;
    include?: Prisma.bookmarksInclude<ExtArgs> | null;
    where: Prisma.bookmarksWhereUniqueInput;
};
export type bookmarksFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type bookmarksFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type bookmarksFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type bookmarksCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.bookmarksSelect<ExtArgs> | null;
    omit?: Prisma.bookmarksOmit<ExtArgs> | null;
    include?: Prisma.bookmarksInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.bookmarksCreateInput, Prisma.bookmarksUncheckedCreateInput>;
};
export type bookmarksCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.bookmarksCreateManyInput | Prisma.bookmarksCreateManyInput[];
    skipDuplicates?: boolean;
};
export type bookmarksUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.bookmarksSelect<ExtArgs> | null;
    omit?: Prisma.bookmarksOmit<ExtArgs> | null;
    include?: Prisma.bookmarksInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.bookmarksUpdateInput, Prisma.bookmarksUncheckedUpdateInput>;
    where: Prisma.bookmarksWhereUniqueInput;
};
export type bookmarksUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.bookmarksUpdateManyMutationInput, Prisma.bookmarksUncheckedUpdateManyInput>;
    where?: Prisma.bookmarksWhereInput;
    limit?: number;
};
export type bookmarksUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.bookmarksSelect<ExtArgs> | null;
    omit?: Prisma.bookmarksOmit<ExtArgs> | null;
    include?: Prisma.bookmarksInclude<ExtArgs> | null;
    where: Prisma.bookmarksWhereUniqueInput;
    create: Prisma.XOR<Prisma.bookmarksCreateInput, Prisma.bookmarksUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.bookmarksUpdateInput, Prisma.bookmarksUncheckedUpdateInput>;
};
export type bookmarksDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.bookmarksSelect<ExtArgs> | null;
    omit?: Prisma.bookmarksOmit<ExtArgs> | null;
    include?: Prisma.bookmarksInclude<ExtArgs> | null;
    where: Prisma.bookmarksWhereUniqueInput;
};
export type bookmarksDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.bookmarksWhereInput;
    limit?: number;
};
export type bookmarksDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.bookmarksSelect<ExtArgs> | null;
    omit?: Prisma.bookmarksOmit<ExtArgs> | null;
    include?: Prisma.bookmarksInclude<ExtArgs> | null;
};
