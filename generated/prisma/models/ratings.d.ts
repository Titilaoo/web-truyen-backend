import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ratingsModel = runtime.Types.Result.DefaultSelection<Prisma.$ratingsPayload>;
export type AggregateRatings = {
    _count: RatingsCountAggregateOutputType | null;
    _avg: RatingsAvgAggregateOutputType | null;
    _sum: RatingsSumAggregateOutputType | null;
    _min: RatingsMinAggregateOutputType | null;
    _max: RatingsMaxAggregateOutputType | null;
};
export type RatingsAvgAggregateOutputType = {
    score: number | null;
    user_id: number | null;
};
export type RatingsSumAggregateOutputType = {
    score: number | null;
    user_id: number | null;
};
export type RatingsMinAggregateOutputType = {
    id: string | null;
    score: number | null;
    created_at: Date | null;
    last_updated: Date | null;
    user_id: number | null;
    story_id: string | null;
};
export type RatingsMaxAggregateOutputType = {
    id: string | null;
    score: number | null;
    created_at: Date | null;
    last_updated: Date | null;
    user_id: number | null;
    story_id: string | null;
};
export type RatingsCountAggregateOutputType = {
    id: number;
    score: number;
    created_at: number;
    last_updated: number;
    user_id: number;
    story_id: number;
    _all: number;
};
export type RatingsAvgAggregateInputType = {
    score?: true;
    user_id?: true;
};
export type RatingsSumAggregateInputType = {
    score?: true;
    user_id?: true;
};
export type RatingsMinAggregateInputType = {
    id?: true;
    score?: true;
    created_at?: true;
    last_updated?: true;
    user_id?: true;
    story_id?: true;
};
export type RatingsMaxAggregateInputType = {
    id?: true;
    score?: true;
    created_at?: true;
    last_updated?: true;
    user_id?: true;
    story_id?: true;
};
export type RatingsCountAggregateInputType = {
    id?: true;
    score?: true;
    created_at?: true;
    last_updated?: true;
    user_id?: true;
    story_id?: true;
    _all?: true;
};
export type RatingsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ratingsWhereInput;
    orderBy?: Prisma.ratingsOrderByWithRelationInput | Prisma.ratingsOrderByWithRelationInput[];
    cursor?: Prisma.ratingsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | RatingsCountAggregateInputType;
    _avg?: RatingsAvgAggregateInputType;
    _sum?: RatingsSumAggregateInputType;
    _min?: RatingsMinAggregateInputType;
    _max?: RatingsMaxAggregateInputType;
};
export type GetRatingsAggregateType<T extends RatingsAggregateArgs> = {
    [P in keyof T & keyof AggregateRatings]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateRatings[P]> : Prisma.GetScalarType<T[P], AggregateRatings[P]>;
};
export type ratingsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ratingsWhereInput;
    orderBy?: Prisma.ratingsOrderByWithAggregationInput | Prisma.ratingsOrderByWithAggregationInput[];
    by: Prisma.RatingsScalarFieldEnum[] | Prisma.RatingsScalarFieldEnum;
    having?: Prisma.ratingsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: RatingsCountAggregateInputType | true;
    _avg?: RatingsAvgAggregateInputType;
    _sum?: RatingsSumAggregateInputType;
    _min?: RatingsMinAggregateInputType;
    _max?: RatingsMaxAggregateInputType;
};
export type RatingsGroupByOutputType = {
    id: string;
    score: number;
    created_at: Date;
    last_updated: Date;
    user_id: number;
    story_id: string;
    _count: RatingsCountAggregateOutputType | null;
    _avg: RatingsAvgAggregateOutputType | null;
    _sum: RatingsSumAggregateOutputType | null;
    _min: RatingsMinAggregateOutputType | null;
    _max: RatingsMaxAggregateOutputType | null;
};
export type GetRatingsGroupByPayload<T extends ratingsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<RatingsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof RatingsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], RatingsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], RatingsGroupByOutputType[P]>;
}>>;
export type ratingsWhereInput = {
    AND?: Prisma.ratingsWhereInput | Prisma.ratingsWhereInput[];
    OR?: Prisma.ratingsWhereInput[];
    NOT?: Prisma.ratingsWhereInput | Prisma.ratingsWhereInput[];
    id?: Prisma.StringFilter<"ratings"> | string;
    score?: Prisma.IntFilter<"ratings"> | number;
    created_at?: Prisma.DateTimeFilter<"ratings"> | Date | string;
    last_updated?: Prisma.DateTimeFilter<"ratings"> | Date | string;
    user_id?: Prisma.IntFilter<"ratings"> | number;
    story_id?: Prisma.StringFilter<"ratings"> | string;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
    stories?: Prisma.XOR<Prisma.StoriesScalarRelationFilter, Prisma.storiesWhereInput>;
};
export type ratingsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    score?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    last_updated?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    story_id?: Prisma.SortOrder;
    users?: Prisma.usersOrderByWithRelationInput;
    stories?: Prisma.storiesOrderByWithRelationInput;
    _relevance?: Prisma.ratingsOrderByRelevanceInput;
};
export type ratingsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    user_id_story_id?: Prisma.ratingsUser_idStory_idCompoundUniqueInput;
    AND?: Prisma.ratingsWhereInput | Prisma.ratingsWhereInput[];
    OR?: Prisma.ratingsWhereInput[];
    NOT?: Prisma.ratingsWhereInput | Prisma.ratingsWhereInput[];
    score?: Prisma.IntFilter<"ratings"> | number;
    created_at?: Prisma.DateTimeFilter<"ratings"> | Date | string;
    last_updated?: Prisma.DateTimeFilter<"ratings"> | Date | string;
    user_id?: Prisma.IntFilter<"ratings"> | number;
    story_id?: Prisma.StringFilter<"ratings"> | string;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
    stories?: Prisma.XOR<Prisma.StoriesScalarRelationFilter, Prisma.storiesWhereInput>;
}, "id" | "user_id_story_id">;
export type ratingsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    score?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    last_updated?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    story_id?: Prisma.SortOrder;
    _count?: Prisma.ratingsCountOrderByAggregateInput;
    _avg?: Prisma.ratingsAvgOrderByAggregateInput;
    _max?: Prisma.ratingsMaxOrderByAggregateInput;
    _min?: Prisma.ratingsMinOrderByAggregateInput;
    _sum?: Prisma.ratingsSumOrderByAggregateInput;
};
export type ratingsScalarWhereWithAggregatesInput = {
    AND?: Prisma.ratingsScalarWhereWithAggregatesInput | Prisma.ratingsScalarWhereWithAggregatesInput[];
    OR?: Prisma.ratingsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ratingsScalarWhereWithAggregatesInput | Prisma.ratingsScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"ratings"> | string;
    score?: Prisma.IntWithAggregatesFilter<"ratings"> | number;
    created_at?: Prisma.DateTimeWithAggregatesFilter<"ratings"> | Date | string;
    last_updated?: Prisma.DateTimeWithAggregatesFilter<"ratings"> | Date | string;
    user_id?: Prisma.IntWithAggregatesFilter<"ratings"> | number;
    story_id?: Prisma.StringWithAggregatesFilter<"ratings"> | string;
};
export type ratingsCreateInput = {
    id: string;
    score: number;
    created_at?: Date | string;
    last_updated?: Date | string;
    users: Prisma.usersCreateNestedOneWithoutRatingsInput;
    stories: Prisma.storiesCreateNestedOneWithoutRatingsInput;
};
export type ratingsUncheckedCreateInput = {
    id: string;
    score: number;
    created_at?: Date | string;
    last_updated?: Date | string;
    user_id: number;
    story_id: string;
};
export type ratingsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    score?: Prisma.IntFieldUpdateOperationsInput | number;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_updated?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    users?: Prisma.usersUpdateOneRequiredWithoutRatingsNestedInput;
    stories?: Prisma.storiesUpdateOneRequiredWithoutRatingsNestedInput;
};
export type ratingsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    score?: Prisma.IntFieldUpdateOperationsInput | number;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_updated?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user_id?: Prisma.IntFieldUpdateOperationsInput | number;
    story_id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ratingsCreateManyInput = {
    id: string;
    score: number;
    created_at?: Date | string;
    last_updated?: Date | string;
    user_id: number;
    story_id: string;
};
export type ratingsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    score?: Prisma.IntFieldUpdateOperationsInput | number;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_updated?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ratingsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    score?: Prisma.IntFieldUpdateOperationsInput | number;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_updated?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user_id?: Prisma.IntFieldUpdateOperationsInput | number;
    story_id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type RatingsListRelationFilter = {
    every?: Prisma.ratingsWhereInput;
    some?: Prisma.ratingsWhereInput;
    none?: Prisma.ratingsWhereInput;
};
export type ratingsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ratingsOrderByRelevanceInput = {
    fields: Prisma.ratingsOrderByRelevanceFieldEnum | Prisma.ratingsOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type ratingsUser_idStory_idCompoundUniqueInput = {
    user_id: number;
    story_id: string;
};
export type ratingsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    score?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    last_updated?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    story_id?: Prisma.SortOrder;
};
export type ratingsAvgOrderByAggregateInput = {
    score?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
};
export type ratingsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    score?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    last_updated?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    story_id?: Prisma.SortOrder;
};
export type ratingsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    score?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    last_updated?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    story_id?: Prisma.SortOrder;
};
export type ratingsSumOrderByAggregateInput = {
    score?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
};
export type ratingsCreateNestedManyWithoutStoriesInput = {
    create?: Prisma.XOR<Prisma.ratingsCreateWithoutStoriesInput, Prisma.ratingsUncheckedCreateWithoutStoriesInput> | Prisma.ratingsCreateWithoutStoriesInput[] | Prisma.ratingsUncheckedCreateWithoutStoriesInput[];
    connectOrCreate?: Prisma.ratingsCreateOrConnectWithoutStoriesInput | Prisma.ratingsCreateOrConnectWithoutStoriesInput[];
    createMany?: Prisma.ratingsCreateManyStoriesInputEnvelope;
    connect?: Prisma.ratingsWhereUniqueInput | Prisma.ratingsWhereUniqueInput[];
};
export type ratingsUncheckedCreateNestedManyWithoutStoriesInput = {
    create?: Prisma.XOR<Prisma.ratingsCreateWithoutStoriesInput, Prisma.ratingsUncheckedCreateWithoutStoriesInput> | Prisma.ratingsCreateWithoutStoriesInput[] | Prisma.ratingsUncheckedCreateWithoutStoriesInput[];
    connectOrCreate?: Prisma.ratingsCreateOrConnectWithoutStoriesInput | Prisma.ratingsCreateOrConnectWithoutStoriesInput[];
    createMany?: Prisma.ratingsCreateManyStoriesInputEnvelope;
    connect?: Prisma.ratingsWhereUniqueInput | Prisma.ratingsWhereUniqueInput[];
};
export type ratingsUpdateManyWithoutStoriesNestedInput = {
    create?: Prisma.XOR<Prisma.ratingsCreateWithoutStoriesInput, Prisma.ratingsUncheckedCreateWithoutStoriesInput> | Prisma.ratingsCreateWithoutStoriesInput[] | Prisma.ratingsUncheckedCreateWithoutStoriesInput[];
    connectOrCreate?: Prisma.ratingsCreateOrConnectWithoutStoriesInput | Prisma.ratingsCreateOrConnectWithoutStoriesInput[];
    upsert?: Prisma.ratingsUpsertWithWhereUniqueWithoutStoriesInput | Prisma.ratingsUpsertWithWhereUniqueWithoutStoriesInput[];
    createMany?: Prisma.ratingsCreateManyStoriesInputEnvelope;
    set?: Prisma.ratingsWhereUniqueInput | Prisma.ratingsWhereUniqueInput[];
    disconnect?: Prisma.ratingsWhereUniqueInput | Prisma.ratingsWhereUniqueInput[];
    delete?: Prisma.ratingsWhereUniqueInput | Prisma.ratingsWhereUniqueInput[];
    connect?: Prisma.ratingsWhereUniqueInput | Prisma.ratingsWhereUniqueInput[];
    update?: Prisma.ratingsUpdateWithWhereUniqueWithoutStoriesInput | Prisma.ratingsUpdateWithWhereUniqueWithoutStoriesInput[];
    updateMany?: Prisma.ratingsUpdateManyWithWhereWithoutStoriesInput | Prisma.ratingsUpdateManyWithWhereWithoutStoriesInput[];
    deleteMany?: Prisma.ratingsScalarWhereInput | Prisma.ratingsScalarWhereInput[];
};
export type ratingsUncheckedUpdateManyWithoutStoriesNestedInput = {
    create?: Prisma.XOR<Prisma.ratingsCreateWithoutStoriesInput, Prisma.ratingsUncheckedCreateWithoutStoriesInput> | Prisma.ratingsCreateWithoutStoriesInput[] | Prisma.ratingsUncheckedCreateWithoutStoriesInput[];
    connectOrCreate?: Prisma.ratingsCreateOrConnectWithoutStoriesInput | Prisma.ratingsCreateOrConnectWithoutStoriesInput[];
    upsert?: Prisma.ratingsUpsertWithWhereUniqueWithoutStoriesInput | Prisma.ratingsUpsertWithWhereUniqueWithoutStoriesInput[];
    createMany?: Prisma.ratingsCreateManyStoriesInputEnvelope;
    set?: Prisma.ratingsWhereUniqueInput | Prisma.ratingsWhereUniqueInput[];
    disconnect?: Prisma.ratingsWhereUniqueInput | Prisma.ratingsWhereUniqueInput[];
    delete?: Prisma.ratingsWhereUniqueInput | Prisma.ratingsWhereUniqueInput[];
    connect?: Prisma.ratingsWhereUniqueInput | Prisma.ratingsWhereUniqueInput[];
    update?: Prisma.ratingsUpdateWithWhereUniqueWithoutStoriesInput | Prisma.ratingsUpdateWithWhereUniqueWithoutStoriesInput[];
    updateMany?: Prisma.ratingsUpdateManyWithWhereWithoutStoriesInput | Prisma.ratingsUpdateManyWithWhereWithoutStoriesInput[];
    deleteMany?: Prisma.ratingsScalarWhereInput | Prisma.ratingsScalarWhereInput[];
};
export type ratingsCreateNestedManyWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.ratingsCreateWithoutUsersInput, Prisma.ratingsUncheckedCreateWithoutUsersInput> | Prisma.ratingsCreateWithoutUsersInput[] | Prisma.ratingsUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.ratingsCreateOrConnectWithoutUsersInput | Prisma.ratingsCreateOrConnectWithoutUsersInput[];
    createMany?: Prisma.ratingsCreateManyUsersInputEnvelope;
    connect?: Prisma.ratingsWhereUniqueInput | Prisma.ratingsWhereUniqueInput[];
};
export type ratingsUncheckedCreateNestedManyWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.ratingsCreateWithoutUsersInput, Prisma.ratingsUncheckedCreateWithoutUsersInput> | Prisma.ratingsCreateWithoutUsersInput[] | Prisma.ratingsUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.ratingsCreateOrConnectWithoutUsersInput | Prisma.ratingsCreateOrConnectWithoutUsersInput[];
    createMany?: Prisma.ratingsCreateManyUsersInputEnvelope;
    connect?: Prisma.ratingsWhereUniqueInput | Prisma.ratingsWhereUniqueInput[];
};
export type ratingsUpdateManyWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.ratingsCreateWithoutUsersInput, Prisma.ratingsUncheckedCreateWithoutUsersInput> | Prisma.ratingsCreateWithoutUsersInput[] | Prisma.ratingsUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.ratingsCreateOrConnectWithoutUsersInput | Prisma.ratingsCreateOrConnectWithoutUsersInput[];
    upsert?: Prisma.ratingsUpsertWithWhereUniqueWithoutUsersInput | Prisma.ratingsUpsertWithWhereUniqueWithoutUsersInput[];
    createMany?: Prisma.ratingsCreateManyUsersInputEnvelope;
    set?: Prisma.ratingsWhereUniqueInput | Prisma.ratingsWhereUniqueInput[];
    disconnect?: Prisma.ratingsWhereUniqueInput | Prisma.ratingsWhereUniqueInput[];
    delete?: Prisma.ratingsWhereUniqueInput | Prisma.ratingsWhereUniqueInput[];
    connect?: Prisma.ratingsWhereUniqueInput | Prisma.ratingsWhereUniqueInput[];
    update?: Prisma.ratingsUpdateWithWhereUniqueWithoutUsersInput | Prisma.ratingsUpdateWithWhereUniqueWithoutUsersInput[];
    updateMany?: Prisma.ratingsUpdateManyWithWhereWithoutUsersInput | Prisma.ratingsUpdateManyWithWhereWithoutUsersInput[];
    deleteMany?: Prisma.ratingsScalarWhereInput | Prisma.ratingsScalarWhereInput[];
};
export type ratingsUncheckedUpdateManyWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.ratingsCreateWithoutUsersInput, Prisma.ratingsUncheckedCreateWithoutUsersInput> | Prisma.ratingsCreateWithoutUsersInput[] | Prisma.ratingsUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.ratingsCreateOrConnectWithoutUsersInput | Prisma.ratingsCreateOrConnectWithoutUsersInput[];
    upsert?: Prisma.ratingsUpsertWithWhereUniqueWithoutUsersInput | Prisma.ratingsUpsertWithWhereUniqueWithoutUsersInput[];
    createMany?: Prisma.ratingsCreateManyUsersInputEnvelope;
    set?: Prisma.ratingsWhereUniqueInput | Prisma.ratingsWhereUniqueInput[];
    disconnect?: Prisma.ratingsWhereUniqueInput | Prisma.ratingsWhereUniqueInput[];
    delete?: Prisma.ratingsWhereUniqueInput | Prisma.ratingsWhereUniqueInput[];
    connect?: Prisma.ratingsWhereUniqueInput | Prisma.ratingsWhereUniqueInput[];
    update?: Prisma.ratingsUpdateWithWhereUniqueWithoutUsersInput | Prisma.ratingsUpdateWithWhereUniqueWithoutUsersInput[];
    updateMany?: Prisma.ratingsUpdateManyWithWhereWithoutUsersInput | Prisma.ratingsUpdateManyWithWhereWithoutUsersInput[];
    deleteMany?: Prisma.ratingsScalarWhereInput | Prisma.ratingsScalarWhereInput[];
};
export type ratingsCreateWithoutStoriesInput = {
    id: string;
    score: number;
    created_at?: Date | string;
    last_updated?: Date | string;
    users: Prisma.usersCreateNestedOneWithoutRatingsInput;
};
export type ratingsUncheckedCreateWithoutStoriesInput = {
    id: string;
    score: number;
    created_at?: Date | string;
    last_updated?: Date | string;
    user_id: number;
};
export type ratingsCreateOrConnectWithoutStoriesInput = {
    where: Prisma.ratingsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ratingsCreateWithoutStoriesInput, Prisma.ratingsUncheckedCreateWithoutStoriesInput>;
};
export type ratingsCreateManyStoriesInputEnvelope = {
    data: Prisma.ratingsCreateManyStoriesInput | Prisma.ratingsCreateManyStoriesInput[];
    skipDuplicates?: boolean;
};
export type ratingsUpsertWithWhereUniqueWithoutStoriesInput = {
    where: Prisma.ratingsWhereUniqueInput;
    update: Prisma.XOR<Prisma.ratingsUpdateWithoutStoriesInput, Prisma.ratingsUncheckedUpdateWithoutStoriesInput>;
    create: Prisma.XOR<Prisma.ratingsCreateWithoutStoriesInput, Prisma.ratingsUncheckedCreateWithoutStoriesInput>;
};
export type ratingsUpdateWithWhereUniqueWithoutStoriesInput = {
    where: Prisma.ratingsWhereUniqueInput;
    data: Prisma.XOR<Prisma.ratingsUpdateWithoutStoriesInput, Prisma.ratingsUncheckedUpdateWithoutStoriesInput>;
};
export type ratingsUpdateManyWithWhereWithoutStoriesInput = {
    where: Prisma.ratingsScalarWhereInput;
    data: Prisma.XOR<Prisma.ratingsUpdateManyMutationInput, Prisma.ratingsUncheckedUpdateManyWithoutStoriesInput>;
};
export type ratingsScalarWhereInput = {
    AND?: Prisma.ratingsScalarWhereInput | Prisma.ratingsScalarWhereInput[];
    OR?: Prisma.ratingsScalarWhereInput[];
    NOT?: Prisma.ratingsScalarWhereInput | Prisma.ratingsScalarWhereInput[];
    id?: Prisma.StringFilter<"ratings"> | string;
    score?: Prisma.IntFilter<"ratings"> | number;
    created_at?: Prisma.DateTimeFilter<"ratings"> | Date | string;
    last_updated?: Prisma.DateTimeFilter<"ratings"> | Date | string;
    user_id?: Prisma.IntFilter<"ratings"> | number;
    story_id?: Prisma.StringFilter<"ratings"> | string;
};
export type ratingsCreateWithoutUsersInput = {
    id: string;
    score: number;
    created_at?: Date | string;
    last_updated?: Date | string;
    stories: Prisma.storiesCreateNestedOneWithoutRatingsInput;
};
export type ratingsUncheckedCreateWithoutUsersInput = {
    id: string;
    score: number;
    created_at?: Date | string;
    last_updated?: Date | string;
    story_id: string;
};
export type ratingsCreateOrConnectWithoutUsersInput = {
    where: Prisma.ratingsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ratingsCreateWithoutUsersInput, Prisma.ratingsUncheckedCreateWithoutUsersInput>;
};
export type ratingsCreateManyUsersInputEnvelope = {
    data: Prisma.ratingsCreateManyUsersInput | Prisma.ratingsCreateManyUsersInput[];
    skipDuplicates?: boolean;
};
export type ratingsUpsertWithWhereUniqueWithoutUsersInput = {
    where: Prisma.ratingsWhereUniqueInput;
    update: Prisma.XOR<Prisma.ratingsUpdateWithoutUsersInput, Prisma.ratingsUncheckedUpdateWithoutUsersInput>;
    create: Prisma.XOR<Prisma.ratingsCreateWithoutUsersInput, Prisma.ratingsUncheckedCreateWithoutUsersInput>;
};
export type ratingsUpdateWithWhereUniqueWithoutUsersInput = {
    where: Prisma.ratingsWhereUniqueInput;
    data: Prisma.XOR<Prisma.ratingsUpdateWithoutUsersInput, Prisma.ratingsUncheckedUpdateWithoutUsersInput>;
};
export type ratingsUpdateManyWithWhereWithoutUsersInput = {
    where: Prisma.ratingsScalarWhereInput;
    data: Prisma.XOR<Prisma.ratingsUpdateManyMutationInput, Prisma.ratingsUncheckedUpdateManyWithoutUsersInput>;
};
export type ratingsCreateManyStoriesInput = {
    id: string;
    score: number;
    created_at?: Date | string;
    last_updated?: Date | string;
    user_id: number;
};
export type ratingsUpdateWithoutStoriesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    score?: Prisma.IntFieldUpdateOperationsInput | number;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_updated?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    users?: Prisma.usersUpdateOneRequiredWithoutRatingsNestedInput;
};
export type ratingsUncheckedUpdateWithoutStoriesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    score?: Prisma.IntFieldUpdateOperationsInput | number;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_updated?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user_id?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type ratingsUncheckedUpdateManyWithoutStoriesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    score?: Prisma.IntFieldUpdateOperationsInput | number;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_updated?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user_id?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type ratingsCreateManyUsersInput = {
    id: string;
    score: number;
    created_at?: Date | string;
    last_updated?: Date | string;
    story_id: string;
};
export type ratingsUpdateWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    score?: Prisma.IntFieldUpdateOperationsInput | number;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_updated?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    stories?: Prisma.storiesUpdateOneRequiredWithoutRatingsNestedInput;
};
export type ratingsUncheckedUpdateWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    score?: Prisma.IntFieldUpdateOperationsInput | number;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_updated?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    story_id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ratingsUncheckedUpdateManyWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    score?: Prisma.IntFieldUpdateOperationsInput | number;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    last_updated?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    story_id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ratingsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    score?: boolean;
    created_at?: boolean;
    last_updated?: boolean;
    user_id?: boolean;
    story_id?: boolean;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
    stories?: boolean | Prisma.storiesDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["ratings"]>;
export type ratingsSelectScalar = {
    id?: boolean;
    score?: boolean;
    created_at?: boolean;
    last_updated?: boolean;
    user_id?: boolean;
    story_id?: boolean;
};
export type ratingsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "score" | "created_at" | "last_updated" | "user_id" | "story_id", ExtArgs["result"]["ratings"]>;
export type ratingsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
    stories?: boolean | Prisma.storiesDefaultArgs<ExtArgs>;
};
export type $ratingsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ratings";
    objects: {
        users: Prisma.$usersPayload<ExtArgs>;
        stories: Prisma.$storiesPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        score: number;
        created_at: Date;
        last_updated: Date;
        user_id: number;
        story_id: string;
    }, ExtArgs["result"]["ratings"]>;
    composites: {};
};
export type ratingsGetPayload<S extends boolean | null | undefined | ratingsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ratingsPayload, S>;
export type ratingsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ratingsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: RatingsCountAggregateInputType | true;
};
export interface ratingsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ratings'];
        meta: {
            name: 'ratings';
        };
    };
    findUnique<T extends ratingsFindUniqueArgs>(args: Prisma.SelectSubset<T, ratingsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ratingsClient<runtime.Types.Result.GetResult<Prisma.$ratingsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ratingsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ratingsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ratingsClient<runtime.Types.Result.GetResult<Prisma.$ratingsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ratingsFindFirstArgs>(args?: Prisma.SelectSubset<T, ratingsFindFirstArgs<ExtArgs>>): Prisma.Prisma__ratingsClient<runtime.Types.Result.GetResult<Prisma.$ratingsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ratingsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ratingsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ratingsClient<runtime.Types.Result.GetResult<Prisma.$ratingsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ratingsFindManyArgs>(args?: Prisma.SelectSubset<T, ratingsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ratingsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ratingsCreateArgs>(args: Prisma.SelectSubset<T, ratingsCreateArgs<ExtArgs>>): Prisma.Prisma__ratingsClient<runtime.Types.Result.GetResult<Prisma.$ratingsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ratingsCreateManyArgs>(args?: Prisma.SelectSubset<T, ratingsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    delete<T extends ratingsDeleteArgs>(args: Prisma.SelectSubset<T, ratingsDeleteArgs<ExtArgs>>): Prisma.Prisma__ratingsClient<runtime.Types.Result.GetResult<Prisma.$ratingsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ratingsUpdateArgs>(args: Prisma.SelectSubset<T, ratingsUpdateArgs<ExtArgs>>): Prisma.Prisma__ratingsClient<runtime.Types.Result.GetResult<Prisma.$ratingsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ratingsDeleteManyArgs>(args?: Prisma.SelectSubset<T, ratingsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ratingsUpdateManyArgs>(args: Prisma.SelectSubset<T, ratingsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    upsert<T extends ratingsUpsertArgs>(args: Prisma.SelectSubset<T, ratingsUpsertArgs<ExtArgs>>): Prisma.Prisma__ratingsClient<runtime.Types.Result.GetResult<Prisma.$ratingsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ratingsCountArgs>(args?: Prisma.Subset<T, ratingsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], RatingsCountAggregateOutputType> : number>;
    aggregate<T extends RatingsAggregateArgs>(args: Prisma.Subset<T, RatingsAggregateArgs>): Prisma.PrismaPromise<GetRatingsAggregateType<T>>;
    groupBy<T extends ratingsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ratingsGroupByArgs['orderBy'];
    } : {
        orderBy?: ratingsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ratingsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRatingsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ratingsFieldRefs;
}
export interface Prisma__ratingsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    users<T extends Prisma.usersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.usersDefaultArgs<ExtArgs>>): Prisma.Prisma__usersClient<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    stories<T extends Prisma.storiesDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.storiesDefaultArgs<ExtArgs>>): Prisma.Prisma__storiesClient<runtime.Types.Result.GetResult<Prisma.$storiesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ratingsFieldRefs {
    readonly id: Prisma.FieldRef<"ratings", 'String'>;
    readonly score: Prisma.FieldRef<"ratings", 'Int'>;
    readonly created_at: Prisma.FieldRef<"ratings", 'DateTime'>;
    readonly last_updated: Prisma.FieldRef<"ratings", 'DateTime'>;
    readonly user_id: Prisma.FieldRef<"ratings", 'Int'>;
    readonly story_id: Prisma.FieldRef<"ratings", 'String'>;
}
export type ratingsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ratingsSelect<ExtArgs> | null;
    omit?: Prisma.ratingsOmit<ExtArgs> | null;
    include?: Prisma.ratingsInclude<ExtArgs> | null;
    where: Prisma.ratingsWhereUniqueInput;
};
export type ratingsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ratingsSelect<ExtArgs> | null;
    omit?: Prisma.ratingsOmit<ExtArgs> | null;
    include?: Prisma.ratingsInclude<ExtArgs> | null;
    where: Prisma.ratingsWhereUniqueInput;
};
export type ratingsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ratingsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ratingsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ratingsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ratingsSelect<ExtArgs> | null;
    omit?: Prisma.ratingsOmit<ExtArgs> | null;
    include?: Prisma.ratingsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ratingsCreateInput, Prisma.ratingsUncheckedCreateInput>;
};
export type ratingsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ratingsCreateManyInput | Prisma.ratingsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ratingsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ratingsSelect<ExtArgs> | null;
    omit?: Prisma.ratingsOmit<ExtArgs> | null;
    include?: Prisma.ratingsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ratingsUpdateInput, Prisma.ratingsUncheckedUpdateInput>;
    where: Prisma.ratingsWhereUniqueInput;
};
export type ratingsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ratingsUpdateManyMutationInput, Prisma.ratingsUncheckedUpdateManyInput>;
    where?: Prisma.ratingsWhereInput;
    limit?: number;
};
export type ratingsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ratingsSelect<ExtArgs> | null;
    omit?: Prisma.ratingsOmit<ExtArgs> | null;
    include?: Prisma.ratingsInclude<ExtArgs> | null;
    where: Prisma.ratingsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ratingsCreateInput, Prisma.ratingsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ratingsUpdateInput, Prisma.ratingsUncheckedUpdateInput>;
};
export type ratingsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ratingsSelect<ExtArgs> | null;
    omit?: Prisma.ratingsOmit<ExtArgs> | null;
    include?: Prisma.ratingsInclude<ExtArgs> | null;
    where: Prisma.ratingsWhereUniqueInput;
};
export type ratingsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ratingsWhereInput;
    limit?: number;
};
export type ratingsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ratingsSelect<ExtArgs> | null;
    omit?: Prisma.ratingsOmit<ExtArgs> | null;
    include?: Prisma.ratingsInclude<ExtArgs> | null;
};
