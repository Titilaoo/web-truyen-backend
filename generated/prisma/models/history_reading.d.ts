import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type history_readingModel = runtime.Types.Result.DefaultSelection<Prisma.$history_readingPayload>;
export type AggregateHistory_reading = {
    _count: History_readingCountAggregateOutputType | null;
    _avg: History_readingAvgAggregateOutputType | null;
    _sum: History_readingSumAggregateOutputType | null;
    _min: History_readingMinAggregateOutputType | null;
    _max: History_readingMaxAggregateOutputType | null;
};
export type History_readingAvgAggregateOutputType = {
    user_id: number | null;
};
export type History_readingSumAggregateOutputType = {
    user_id: number | null;
};
export type History_readingMinAggregateOutputType = {
    id: string | null;
    user_id: number | null;
    story_id: string | null;
    chapter_id: string | null;
    last_read_at: Date | null;
};
export type History_readingMaxAggregateOutputType = {
    id: string | null;
    user_id: number | null;
    story_id: string | null;
    chapter_id: string | null;
    last_read_at: Date | null;
};
export type History_readingCountAggregateOutputType = {
    id: number;
    user_id: number;
    story_id: number;
    chapter_id: number;
    last_read_at: number;
    _all: number;
};
export type History_readingAvgAggregateInputType = {
    user_id?: true;
};
export type History_readingSumAggregateInputType = {
    user_id?: true;
};
export type History_readingMinAggregateInputType = {
    id?: true;
    user_id?: true;
    story_id?: true;
    chapter_id?: true;
    last_read_at?: true;
};
export type History_readingMaxAggregateInputType = {
    id?: true;
    user_id?: true;
    story_id?: true;
    chapter_id?: true;
    last_read_at?: true;
};
export type History_readingCountAggregateInputType = {
    id?: true;
    user_id?: true;
    story_id?: true;
    chapter_id?: true;
    last_read_at?: true;
    _all?: true;
};
export type History_readingAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.history_readingWhereInput;
    orderBy?: Prisma.history_readingOrderByWithRelationInput | Prisma.history_readingOrderByWithRelationInput[];
    cursor?: Prisma.history_readingWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | History_readingCountAggregateInputType;
    _avg?: History_readingAvgAggregateInputType;
    _sum?: History_readingSumAggregateInputType;
    _min?: History_readingMinAggregateInputType;
    _max?: History_readingMaxAggregateInputType;
};
export type GetHistory_readingAggregateType<T extends History_readingAggregateArgs> = {
    [P in keyof T & keyof AggregateHistory_reading]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateHistory_reading[P]> : Prisma.GetScalarType<T[P], AggregateHistory_reading[P]>;
};
export type history_readingGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.history_readingWhereInput;
    orderBy?: Prisma.history_readingOrderByWithAggregationInput | Prisma.history_readingOrderByWithAggregationInput[];
    by: Prisma.History_readingScalarFieldEnum[] | Prisma.History_readingScalarFieldEnum;
    having?: Prisma.history_readingScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: History_readingCountAggregateInputType | true;
    _avg?: History_readingAvgAggregateInputType;
    _sum?: History_readingSumAggregateInputType;
    _min?: History_readingMinAggregateInputType;
    _max?: History_readingMaxAggregateInputType;
};
export type History_readingGroupByOutputType = {
    id: string;
    user_id: number;
    story_id: string;
    chapter_id: string;
    last_read_at: Date;
    _count: History_readingCountAggregateOutputType | null;
    _avg: History_readingAvgAggregateOutputType | null;
    _sum: History_readingSumAggregateOutputType | null;
    _min: History_readingMinAggregateOutputType | null;
    _max: History_readingMaxAggregateOutputType | null;
};
export type GetHistory_readingGroupByPayload<T extends history_readingGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<History_readingGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof History_readingGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], History_readingGroupByOutputType[P]> : Prisma.GetScalarType<T[P], History_readingGroupByOutputType[P]>;
}>>;
export type history_readingWhereInput = {
    AND?: Prisma.history_readingWhereInput | Prisma.history_readingWhereInput[];
    OR?: Prisma.history_readingWhereInput[];
    NOT?: Prisma.history_readingWhereInput | Prisma.history_readingWhereInput[];
    id?: Prisma.StringFilter<"history_reading"> | string;
    user_id?: Prisma.IntFilter<"history_reading"> | number;
    story_id?: Prisma.StringFilter<"history_reading"> | string;
    chapter_id?: Prisma.StringFilter<"history_reading"> | string;
    last_read_at?: Prisma.DateTimeFilter<"history_reading"> | Date | string;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
    stories?: Prisma.XOR<Prisma.StoriesScalarRelationFilter, Prisma.storiesWhereInput>;
    chapters?: Prisma.XOR<Prisma.ChaptersScalarRelationFilter, Prisma.chaptersWhereInput>;
};
export type history_readingOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    story_id?: Prisma.SortOrder;
    chapter_id?: Prisma.SortOrder;
    last_read_at?: Prisma.SortOrder;
    users?: Prisma.usersOrderByWithRelationInput;
    stories?: Prisma.storiesOrderByWithRelationInput;
    chapters?: Prisma.chaptersOrderByWithRelationInput;
    _relevance?: Prisma.history_readingOrderByRelevanceInput;
};
export type history_readingWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    user_id_story_id?: Prisma.history_readingUser_idStory_idCompoundUniqueInput;
    AND?: Prisma.history_readingWhereInput | Prisma.history_readingWhereInput[];
    OR?: Prisma.history_readingWhereInput[];
    NOT?: Prisma.history_readingWhereInput | Prisma.history_readingWhereInput[];
    user_id?: Prisma.IntFilter<"history_reading"> | number;
    story_id?: Prisma.StringFilter<"history_reading"> | string;
    chapter_id?: Prisma.StringFilter<"history_reading"> | string;
    last_read_at?: Prisma.DateTimeFilter<"history_reading"> | Date | string;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
    stories?: Prisma.XOR<Prisma.StoriesScalarRelationFilter, Prisma.storiesWhereInput>;
    chapters?: Prisma.XOR<Prisma.ChaptersScalarRelationFilter, Prisma.chaptersWhereInput>;
}, "id" | "user_id_story_id">;
export type history_readingOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    story_id?: Prisma.SortOrder;
    chapter_id?: Prisma.SortOrder;
    last_read_at?: Prisma.SortOrder;
    _count?: Prisma.history_readingCountOrderByAggregateInput;
    _avg?: Prisma.history_readingAvgOrderByAggregateInput;
    _max?: Prisma.history_readingMaxOrderByAggregateInput;
    _min?: Prisma.history_readingMinOrderByAggregateInput;
    _sum?: Prisma.history_readingSumOrderByAggregateInput;
};
export type history_readingScalarWhereWithAggregatesInput = {
    AND?: Prisma.history_readingScalarWhereWithAggregatesInput | Prisma.history_readingScalarWhereWithAggregatesInput[];
    OR?: Prisma.history_readingScalarWhereWithAggregatesInput[];
    NOT?: Prisma.history_readingScalarWhereWithAggregatesInput | Prisma.history_readingScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"history_reading"> | string;
    user_id?: Prisma.IntWithAggregatesFilter<"history_reading"> | number;
    story_id?: Prisma.StringWithAggregatesFilter<"history_reading"> | string;
    chapter_id?: Prisma.StringWithAggregatesFilter<"history_reading"> | string;
    last_read_at?: Prisma.DateTimeWithAggregatesFilter<"history_reading"> | Date | string;
};
export type history_readingCreateInput = {
    id: string;
    last_read_at: Date | string;
    users: Prisma.usersCreateNestedOneWithoutHistory_readingInput;
    stories: Prisma.storiesCreateNestedOneWithoutHistory_readingInput;
    chapters: Prisma.chaptersCreateNestedOneWithoutHistory_readingInput;
};
export type history_readingUncheckedCreateInput = {
    id: string;
    user_id: number;
    story_id: string;
    chapter_id: string;
    last_read_at: Date | string;
};
export type history_readingUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    last_read_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    users?: Prisma.usersUpdateOneRequiredWithoutHistory_readingNestedInput;
    stories?: Prisma.storiesUpdateOneRequiredWithoutHistory_readingNestedInput;
    chapters?: Prisma.chaptersUpdateOneRequiredWithoutHistory_readingNestedInput;
};
export type history_readingUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.IntFieldUpdateOperationsInput | number;
    story_id?: Prisma.StringFieldUpdateOperationsInput | string;
    chapter_id?: Prisma.StringFieldUpdateOperationsInput | string;
    last_read_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type history_readingCreateManyInput = {
    id: string;
    user_id: number;
    story_id: string;
    chapter_id: string;
    last_read_at: Date | string;
};
export type history_readingUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    last_read_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type history_readingUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.IntFieldUpdateOperationsInput | number;
    story_id?: Prisma.StringFieldUpdateOperationsInput | string;
    chapter_id?: Prisma.StringFieldUpdateOperationsInput | string;
    last_read_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type History_readingListRelationFilter = {
    every?: Prisma.history_readingWhereInput;
    some?: Prisma.history_readingWhereInput;
    none?: Prisma.history_readingWhereInput;
};
export type history_readingOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type history_readingOrderByRelevanceInput = {
    fields: Prisma.history_readingOrderByRelevanceFieldEnum | Prisma.history_readingOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type history_readingUser_idStory_idCompoundUniqueInput = {
    user_id: number;
    story_id: string;
};
export type history_readingCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    story_id?: Prisma.SortOrder;
    chapter_id?: Prisma.SortOrder;
    last_read_at?: Prisma.SortOrder;
};
export type history_readingAvgOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
};
export type history_readingMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    story_id?: Prisma.SortOrder;
    chapter_id?: Prisma.SortOrder;
    last_read_at?: Prisma.SortOrder;
};
export type history_readingMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    story_id?: Prisma.SortOrder;
    chapter_id?: Prisma.SortOrder;
    last_read_at?: Prisma.SortOrder;
};
export type history_readingSumOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
};
export type history_readingCreateNestedManyWithoutChaptersInput = {
    create?: Prisma.XOR<Prisma.history_readingCreateWithoutChaptersInput, Prisma.history_readingUncheckedCreateWithoutChaptersInput> | Prisma.history_readingCreateWithoutChaptersInput[] | Prisma.history_readingUncheckedCreateWithoutChaptersInput[];
    connectOrCreate?: Prisma.history_readingCreateOrConnectWithoutChaptersInput | Prisma.history_readingCreateOrConnectWithoutChaptersInput[];
    createMany?: Prisma.history_readingCreateManyChaptersInputEnvelope;
    connect?: Prisma.history_readingWhereUniqueInput | Prisma.history_readingWhereUniqueInput[];
};
export type history_readingUncheckedCreateNestedManyWithoutChaptersInput = {
    create?: Prisma.XOR<Prisma.history_readingCreateWithoutChaptersInput, Prisma.history_readingUncheckedCreateWithoutChaptersInput> | Prisma.history_readingCreateWithoutChaptersInput[] | Prisma.history_readingUncheckedCreateWithoutChaptersInput[];
    connectOrCreate?: Prisma.history_readingCreateOrConnectWithoutChaptersInput | Prisma.history_readingCreateOrConnectWithoutChaptersInput[];
    createMany?: Prisma.history_readingCreateManyChaptersInputEnvelope;
    connect?: Prisma.history_readingWhereUniqueInput | Prisma.history_readingWhereUniqueInput[];
};
export type history_readingUpdateManyWithoutChaptersNestedInput = {
    create?: Prisma.XOR<Prisma.history_readingCreateWithoutChaptersInput, Prisma.history_readingUncheckedCreateWithoutChaptersInput> | Prisma.history_readingCreateWithoutChaptersInput[] | Prisma.history_readingUncheckedCreateWithoutChaptersInput[];
    connectOrCreate?: Prisma.history_readingCreateOrConnectWithoutChaptersInput | Prisma.history_readingCreateOrConnectWithoutChaptersInput[];
    upsert?: Prisma.history_readingUpsertWithWhereUniqueWithoutChaptersInput | Prisma.history_readingUpsertWithWhereUniqueWithoutChaptersInput[];
    createMany?: Prisma.history_readingCreateManyChaptersInputEnvelope;
    set?: Prisma.history_readingWhereUniqueInput | Prisma.history_readingWhereUniqueInput[];
    disconnect?: Prisma.history_readingWhereUniqueInput | Prisma.history_readingWhereUniqueInput[];
    delete?: Prisma.history_readingWhereUniqueInput | Prisma.history_readingWhereUniqueInput[];
    connect?: Prisma.history_readingWhereUniqueInput | Prisma.history_readingWhereUniqueInput[];
    update?: Prisma.history_readingUpdateWithWhereUniqueWithoutChaptersInput | Prisma.history_readingUpdateWithWhereUniqueWithoutChaptersInput[];
    updateMany?: Prisma.history_readingUpdateManyWithWhereWithoutChaptersInput | Prisma.history_readingUpdateManyWithWhereWithoutChaptersInput[];
    deleteMany?: Prisma.history_readingScalarWhereInput | Prisma.history_readingScalarWhereInput[];
};
export type history_readingUncheckedUpdateManyWithoutChaptersNestedInput = {
    create?: Prisma.XOR<Prisma.history_readingCreateWithoutChaptersInput, Prisma.history_readingUncheckedCreateWithoutChaptersInput> | Prisma.history_readingCreateWithoutChaptersInput[] | Prisma.history_readingUncheckedCreateWithoutChaptersInput[];
    connectOrCreate?: Prisma.history_readingCreateOrConnectWithoutChaptersInput | Prisma.history_readingCreateOrConnectWithoutChaptersInput[];
    upsert?: Prisma.history_readingUpsertWithWhereUniqueWithoutChaptersInput | Prisma.history_readingUpsertWithWhereUniqueWithoutChaptersInput[];
    createMany?: Prisma.history_readingCreateManyChaptersInputEnvelope;
    set?: Prisma.history_readingWhereUniqueInput | Prisma.history_readingWhereUniqueInput[];
    disconnect?: Prisma.history_readingWhereUniqueInput | Prisma.history_readingWhereUniqueInput[];
    delete?: Prisma.history_readingWhereUniqueInput | Prisma.history_readingWhereUniqueInput[];
    connect?: Prisma.history_readingWhereUniqueInput | Prisma.history_readingWhereUniqueInput[];
    update?: Prisma.history_readingUpdateWithWhereUniqueWithoutChaptersInput | Prisma.history_readingUpdateWithWhereUniqueWithoutChaptersInput[];
    updateMany?: Prisma.history_readingUpdateManyWithWhereWithoutChaptersInput | Prisma.history_readingUpdateManyWithWhereWithoutChaptersInput[];
    deleteMany?: Prisma.history_readingScalarWhereInput | Prisma.history_readingScalarWhereInput[];
};
export type history_readingCreateNestedManyWithoutStoriesInput = {
    create?: Prisma.XOR<Prisma.history_readingCreateWithoutStoriesInput, Prisma.history_readingUncheckedCreateWithoutStoriesInput> | Prisma.history_readingCreateWithoutStoriesInput[] | Prisma.history_readingUncheckedCreateWithoutStoriesInput[];
    connectOrCreate?: Prisma.history_readingCreateOrConnectWithoutStoriesInput | Prisma.history_readingCreateOrConnectWithoutStoriesInput[];
    createMany?: Prisma.history_readingCreateManyStoriesInputEnvelope;
    connect?: Prisma.history_readingWhereUniqueInput | Prisma.history_readingWhereUniqueInput[];
};
export type history_readingUncheckedCreateNestedManyWithoutStoriesInput = {
    create?: Prisma.XOR<Prisma.history_readingCreateWithoutStoriesInput, Prisma.history_readingUncheckedCreateWithoutStoriesInput> | Prisma.history_readingCreateWithoutStoriesInput[] | Prisma.history_readingUncheckedCreateWithoutStoriesInput[];
    connectOrCreate?: Prisma.history_readingCreateOrConnectWithoutStoriesInput | Prisma.history_readingCreateOrConnectWithoutStoriesInput[];
    createMany?: Prisma.history_readingCreateManyStoriesInputEnvelope;
    connect?: Prisma.history_readingWhereUniqueInput | Prisma.history_readingWhereUniqueInput[];
};
export type history_readingUpdateManyWithoutStoriesNestedInput = {
    create?: Prisma.XOR<Prisma.history_readingCreateWithoutStoriesInput, Prisma.history_readingUncheckedCreateWithoutStoriesInput> | Prisma.history_readingCreateWithoutStoriesInput[] | Prisma.history_readingUncheckedCreateWithoutStoriesInput[];
    connectOrCreate?: Prisma.history_readingCreateOrConnectWithoutStoriesInput | Prisma.history_readingCreateOrConnectWithoutStoriesInput[];
    upsert?: Prisma.history_readingUpsertWithWhereUniqueWithoutStoriesInput | Prisma.history_readingUpsertWithWhereUniqueWithoutStoriesInput[];
    createMany?: Prisma.history_readingCreateManyStoriesInputEnvelope;
    set?: Prisma.history_readingWhereUniqueInput | Prisma.history_readingWhereUniqueInput[];
    disconnect?: Prisma.history_readingWhereUniqueInput | Prisma.history_readingWhereUniqueInput[];
    delete?: Prisma.history_readingWhereUniqueInput | Prisma.history_readingWhereUniqueInput[];
    connect?: Prisma.history_readingWhereUniqueInput | Prisma.history_readingWhereUniqueInput[];
    update?: Prisma.history_readingUpdateWithWhereUniqueWithoutStoriesInput | Prisma.history_readingUpdateWithWhereUniqueWithoutStoriesInput[];
    updateMany?: Prisma.history_readingUpdateManyWithWhereWithoutStoriesInput | Prisma.history_readingUpdateManyWithWhereWithoutStoriesInput[];
    deleteMany?: Prisma.history_readingScalarWhereInput | Prisma.history_readingScalarWhereInput[];
};
export type history_readingUncheckedUpdateManyWithoutStoriesNestedInput = {
    create?: Prisma.XOR<Prisma.history_readingCreateWithoutStoriesInput, Prisma.history_readingUncheckedCreateWithoutStoriesInput> | Prisma.history_readingCreateWithoutStoriesInput[] | Prisma.history_readingUncheckedCreateWithoutStoriesInput[];
    connectOrCreate?: Prisma.history_readingCreateOrConnectWithoutStoriesInput | Prisma.history_readingCreateOrConnectWithoutStoriesInput[];
    upsert?: Prisma.history_readingUpsertWithWhereUniqueWithoutStoriesInput | Prisma.history_readingUpsertWithWhereUniqueWithoutStoriesInput[];
    createMany?: Prisma.history_readingCreateManyStoriesInputEnvelope;
    set?: Prisma.history_readingWhereUniqueInput | Prisma.history_readingWhereUniqueInput[];
    disconnect?: Prisma.history_readingWhereUniqueInput | Prisma.history_readingWhereUniqueInput[];
    delete?: Prisma.history_readingWhereUniqueInput | Prisma.history_readingWhereUniqueInput[];
    connect?: Prisma.history_readingWhereUniqueInput | Prisma.history_readingWhereUniqueInput[];
    update?: Prisma.history_readingUpdateWithWhereUniqueWithoutStoriesInput | Prisma.history_readingUpdateWithWhereUniqueWithoutStoriesInput[];
    updateMany?: Prisma.history_readingUpdateManyWithWhereWithoutStoriesInput | Prisma.history_readingUpdateManyWithWhereWithoutStoriesInput[];
    deleteMany?: Prisma.history_readingScalarWhereInput | Prisma.history_readingScalarWhereInput[];
};
export type history_readingCreateNestedManyWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.history_readingCreateWithoutUsersInput, Prisma.history_readingUncheckedCreateWithoutUsersInput> | Prisma.history_readingCreateWithoutUsersInput[] | Prisma.history_readingUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.history_readingCreateOrConnectWithoutUsersInput | Prisma.history_readingCreateOrConnectWithoutUsersInput[];
    createMany?: Prisma.history_readingCreateManyUsersInputEnvelope;
    connect?: Prisma.history_readingWhereUniqueInput | Prisma.history_readingWhereUniqueInput[];
};
export type history_readingUncheckedCreateNestedManyWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.history_readingCreateWithoutUsersInput, Prisma.history_readingUncheckedCreateWithoutUsersInput> | Prisma.history_readingCreateWithoutUsersInput[] | Prisma.history_readingUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.history_readingCreateOrConnectWithoutUsersInput | Prisma.history_readingCreateOrConnectWithoutUsersInput[];
    createMany?: Prisma.history_readingCreateManyUsersInputEnvelope;
    connect?: Prisma.history_readingWhereUniqueInput | Prisma.history_readingWhereUniqueInput[];
};
export type history_readingUpdateManyWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.history_readingCreateWithoutUsersInput, Prisma.history_readingUncheckedCreateWithoutUsersInput> | Prisma.history_readingCreateWithoutUsersInput[] | Prisma.history_readingUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.history_readingCreateOrConnectWithoutUsersInput | Prisma.history_readingCreateOrConnectWithoutUsersInput[];
    upsert?: Prisma.history_readingUpsertWithWhereUniqueWithoutUsersInput | Prisma.history_readingUpsertWithWhereUniqueWithoutUsersInput[];
    createMany?: Prisma.history_readingCreateManyUsersInputEnvelope;
    set?: Prisma.history_readingWhereUniqueInput | Prisma.history_readingWhereUniqueInput[];
    disconnect?: Prisma.history_readingWhereUniqueInput | Prisma.history_readingWhereUniqueInput[];
    delete?: Prisma.history_readingWhereUniqueInput | Prisma.history_readingWhereUniqueInput[];
    connect?: Prisma.history_readingWhereUniqueInput | Prisma.history_readingWhereUniqueInput[];
    update?: Prisma.history_readingUpdateWithWhereUniqueWithoutUsersInput | Prisma.history_readingUpdateWithWhereUniqueWithoutUsersInput[];
    updateMany?: Prisma.history_readingUpdateManyWithWhereWithoutUsersInput | Prisma.history_readingUpdateManyWithWhereWithoutUsersInput[];
    deleteMany?: Prisma.history_readingScalarWhereInput | Prisma.history_readingScalarWhereInput[];
};
export type history_readingUncheckedUpdateManyWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.history_readingCreateWithoutUsersInput, Prisma.history_readingUncheckedCreateWithoutUsersInput> | Prisma.history_readingCreateWithoutUsersInput[] | Prisma.history_readingUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.history_readingCreateOrConnectWithoutUsersInput | Prisma.history_readingCreateOrConnectWithoutUsersInput[];
    upsert?: Prisma.history_readingUpsertWithWhereUniqueWithoutUsersInput | Prisma.history_readingUpsertWithWhereUniqueWithoutUsersInput[];
    createMany?: Prisma.history_readingCreateManyUsersInputEnvelope;
    set?: Prisma.history_readingWhereUniqueInput | Prisma.history_readingWhereUniqueInput[];
    disconnect?: Prisma.history_readingWhereUniqueInput | Prisma.history_readingWhereUniqueInput[];
    delete?: Prisma.history_readingWhereUniqueInput | Prisma.history_readingWhereUniqueInput[];
    connect?: Prisma.history_readingWhereUniqueInput | Prisma.history_readingWhereUniqueInput[];
    update?: Prisma.history_readingUpdateWithWhereUniqueWithoutUsersInput | Prisma.history_readingUpdateWithWhereUniqueWithoutUsersInput[];
    updateMany?: Prisma.history_readingUpdateManyWithWhereWithoutUsersInput | Prisma.history_readingUpdateManyWithWhereWithoutUsersInput[];
    deleteMany?: Prisma.history_readingScalarWhereInput | Prisma.history_readingScalarWhereInput[];
};
export type history_readingCreateWithoutChaptersInput = {
    id: string;
    last_read_at: Date | string;
    users: Prisma.usersCreateNestedOneWithoutHistory_readingInput;
    stories: Prisma.storiesCreateNestedOneWithoutHistory_readingInput;
};
export type history_readingUncheckedCreateWithoutChaptersInput = {
    id: string;
    user_id: number;
    story_id: string;
    last_read_at: Date | string;
};
export type history_readingCreateOrConnectWithoutChaptersInput = {
    where: Prisma.history_readingWhereUniqueInput;
    create: Prisma.XOR<Prisma.history_readingCreateWithoutChaptersInput, Prisma.history_readingUncheckedCreateWithoutChaptersInput>;
};
export type history_readingCreateManyChaptersInputEnvelope = {
    data: Prisma.history_readingCreateManyChaptersInput | Prisma.history_readingCreateManyChaptersInput[];
    skipDuplicates?: boolean;
};
export type history_readingUpsertWithWhereUniqueWithoutChaptersInput = {
    where: Prisma.history_readingWhereUniqueInput;
    update: Prisma.XOR<Prisma.history_readingUpdateWithoutChaptersInput, Prisma.history_readingUncheckedUpdateWithoutChaptersInput>;
    create: Prisma.XOR<Prisma.history_readingCreateWithoutChaptersInput, Prisma.history_readingUncheckedCreateWithoutChaptersInput>;
};
export type history_readingUpdateWithWhereUniqueWithoutChaptersInput = {
    where: Prisma.history_readingWhereUniqueInput;
    data: Prisma.XOR<Prisma.history_readingUpdateWithoutChaptersInput, Prisma.history_readingUncheckedUpdateWithoutChaptersInput>;
};
export type history_readingUpdateManyWithWhereWithoutChaptersInput = {
    where: Prisma.history_readingScalarWhereInput;
    data: Prisma.XOR<Prisma.history_readingUpdateManyMutationInput, Prisma.history_readingUncheckedUpdateManyWithoutChaptersInput>;
};
export type history_readingScalarWhereInput = {
    AND?: Prisma.history_readingScalarWhereInput | Prisma.history_readingScalarWhereInput[];
    OR?: Prisma.history_readingScalarWhereInput[];
    NOT?: Prisma.history_readingScalarWhereInput | Prisma.history_readingScalarWhereInput[];
    id?: Prisma.StringFilter<"history_reading"> | string;
    user_id?: Prisma.IntFilter<"history_reading"> | number;
    story_id?: Prisma.StringFilter<"history_reading"> | string;
    chapter_id?: Prisma.StringFilter<"history_reading"> | string;
    last_read_at?: Prisma.DateTimeFilter<"history_reading"> | Date | string;
};
export type history_readingCreateWithoutStoriesInput = {
    id: string;
    last_read_at: Date | string;
    users: Prisma.usersCreateNestedOneWithoutHistory_readingInput;
    chapters: Prisma.chaptersCreateNestedOneWithoutHistory_readingInput;
};
export type history_readingUncheckedCreateWithoutStoriesInput = {
    id: string;
    user_id: number;
    chapter_id: string;
    last_read_at: Date | string;
};
export type history_readingCreateOrConnectWithoutStoriesInput = {
    where: Prisma.history_readingWhereUniqueInput;
    create: Prisma.XOR<Prisma.history_readingCreateWithoutStoriesInput, Prisma.history_readingUncheckedCreateWithoutStoriesInput>;
};
export type history_readingCreateManyStoriesInputEnvelope = {
    data: Prisma.history_readingCreateManyStoriesInput | Prisma.history_readingCreateManyStoriesInput[];
    skipDuplicates?: boolean;
};
export type history_readingUpsertWithWhereUniqueWithoutStoriesInput = {
    where: Prisma.history_readingWhereUniqueInput;
    update: Prisma.XOR<Prisma.history_readingUpdateWithoutStoriesInput, Prisma.history_readingUncheckedUpdateWithoutStoriesInput>;
    create: Prisma.XOR<Prisma.history_readingCreateWithoutStoriesInput, Prisma.history_readingUncheckedCreateWithoutStoriesInput>;
};
export type history_readingUpdateWithWhereUniqueWithoutStoriesInput = {
    where: Prisma.history_readingWhereUniqueInput;
    data: Prisma.XOR<Prisma.history_readingUpdateWithoutStoriesInput, Prisma.history_readingUncheckedUpdateWithoutStoriesInput>;
};
export type history_readingUpdateManyWithWhereWithoutStoriesInput = {
    where: Prisma.history_readingScalarWhereInput;
    data: Prisma.XOR<Prisma.history_readingUpdateManyMutationInput, Prisma.history_readingUncheckedUpdateManyWithoutStoriesInput>;
};
export type history_readingCreateWithoutUsersInput = {
    id: string;
    last_read_at: Date | string;
    stories: Prisma.storiesCreateNestedOneWithoutHistory_readingInput;
    chapters: Prisma.chaptersCreateNestedOneWithoutHistory_readingInput;
};
export type history_readingUncheckedCreateWithoutUsersInput = {
    id: string;
    story_id: string;
    chapter_id: string;
    last_read_at: Date | string;
};
export type history_readingCreateOrConnectWithoutUsersInput = {
    where: Prisma.history_readingWhereUniqueInput;
    create: Prisma.XOR<Prisma.history_readingCreateWithoutUsersInput, Prisma.history_readingUncheckedCreateWithoutUsersInput>;
};
export type history_readingCreateManyUsersInputEnvelope = {
    data: Prisma.history_readingCreateManyUsersInput | Prisma.history_readingCreateManyUsersInput[];
    skipDuplicates?: boolean;
};
export type history_readingUpsertWithWhereUniqueWithoutUsersInput = {
    where: Prisma.history_readingWhereUniqueInput;
    update: Prisma.XOR<Prisma.history_readingUpdateWithoutUsersInput, Prisma.history_readingUncheckedUpdateWithoutUsersInput>;
    create: Prisma.XOR<Prisma.history_readingCreateWithoutUsersInput, Prisma.history_readingUncheckedCreateWithoutUsersInput>;
};
export type history_readingUpdateWithWhereUniqueWithoutUsersInput = {
    where: Prisma.history_readingWhereUniqueInput;
    data: Prisma.XOR<Prisma.history_readingUpdateWithoutUsersInput, Prisma.history_readingUncheckedUpdateWithoutUsersInput>;
};
export type history_readingUpdateManyWithWhereWithoutUsersInput = {
    where: Prisma.history_readingScalarWhereInput;
    data: Prisma.XOR<Prisma.history_readingUpdateManyMutationInput, Prisma.history_readingUncheckedUpdateManyWithoutUsersInput>;
};
export type history_readingCreateManyChaptersInput = {
    id: string;
    user_id: number;
    story_id: string;
    last_read_at: Date | string;
};
export type history_readingUpdateWithoutChaptersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    last_read_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    users?: Prisma.usersUpdateOneRequiredWithoutHistory_readingNestedInput;
    stories?: Prisma.storiesUpdateOneRequiredWithoutHistory_readingNestedInput;
};
export type history_readingUncheckedUpdateWithoutChaptersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.IntFieldUpdateOperationsInput | number;
    story_id?: Prisma.StringFieldUpdateOperationsInput | string;
    last_read_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type history_readingUncheckedUpdateManyWithoutChaptersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.IntFieldUpdateOperationsInput | number;
    story_id?: Prisma.StringFieldUpdateOperationsInput | string;
    last_read_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type history_readingCreateManyStoriesInput = {
    id: string;
    user_id: number;
    chapter_id: string;
    last_read_at: Date | string;
};
export type history_readingUpdateWithoutStoriesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    last_read_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    users?: Prisma.usersUpdateOneRequiredWithoutHistory_readingNestedInput;
    chapters?: Prisma.chaptersUpdateOneRequiredWithoutHistory_readingNestedInput;
};
export type history_readingUncheckedUpdateWithoutStoriesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.IntFieldUpdateOperationsInput | number;
    chapter_id?: Prisma.StringFieldUpdateOperationsInput | string;
    last_read_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type history_readingUncheckedUpdateManyWithoutStoriesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.IntFieldUpdateOperationsInput | number;
    chapter_id?: Prisma.StringFieldUpdateOperationsInput | string;
    last_read_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type history_readingCreateManyUsersInput = {
    id: string;
    story_id: string;
    chapter_id: string;
    last_read_at: Date | string;
};
export type history_readingUpdateWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    last_read_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    stories?: Prisma.storiesUpdateOneRequiredWithoutHistory_readingNestedInput;
    chapters?: Prisma.chaptersUpdateOneRequiredWithoutHistory_readingNestedInput;
};
export type history_readingUncheckedUpdateWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    story_id?: Prisma.StringFieldUpdateOperationsInput | string;
    chapter_id?: Prisma.StringFieldUpdateOperationsInput | string;
    last_read_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type history_readingUncheckedUpdateManyWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    story_id?: Prisma.StringFieldUpdateOperationsInput | string;
    chapter_id?: Prisma.StringFieldUpdateOperationsInput | string;
    last_read_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type history_readingSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    user_id?: boolean;
    story_id?: boolean;
    chapter_id?: boolean;
    last_read_at?: boolean;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
    stories?: boolean | Prisma.storiesDefaultArgs<ExtArgs>;
    chapters?: boolean | Prisma.chaptersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["history_reading"]>;
export type history_readingSelectScalar = {
    id?: boolean;
    user_id?: boolean;
    story_id?: boolean;
    chapter_id?: boolean;
    last_read_at?: boolean;
};
export type history_readingOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "user_id" | "story_id" | "chapter_id" | "last_read_at", ExtArgs["result"]["history_reading"]>;
export type history_readingInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
    stories?: boolean | Prisma.storiesDefaultArgs<ExtArgs>;
    chapters?: boolean | Prisma.chaptersDefaultArgs<ExtArgs>;
};
export type $history_readingPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "history_reading";
    objects: {
        users: Prisma.$usersPayload<ExtArgs>;
        stories: Prisma.$storiesPayload<ExtArgs>;
        chapters: Prisma.$chaptersPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        user_id: number;
        story_id: string;
        chapter_id: string;
        last_read_at: Date;
    }, ExtArgs["result"]["history_reading"]>;
    composites: {};
};
export type history_readingGetPayload<S extends boolean | null | undefined | history_readingDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$history_readingPayload, S>;
export type history_readingCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<history_readingFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: History_readingCountAggregateInputType | true;
};
export interface history_readingDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['history_reading'];
        meta: {
            name: 'history_reading';
        };
    };
    findUnique<T extends history_readingFindUniqueArgs>(args: Prisma.SelectSubset<T, history_readingFindUniqueArgs<ExtArgs>>): Prisma.Prisma__history_readingClient<runtime.Types.Result.GetResult<Prisma.$history_readingPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends history_readingFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, history_readingFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__history_readingClient<runtime.Types.Result.GetResult<Prisma.$history_readingPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends history_readingFindFirstArgs>(args?: Prisma.SelectSubset<T, history_readingFindFirstArgs<ExtArgs>>): Prisma.Prisma__history_readingClient<runtime.Types.Result.GetResult<Prisma.$history_readingPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends history_readingFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, history_readingFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__history_readingClient<runtime.Types.Result.GetResult<Prisma.$history_readingPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends history_readingFindManyArgs>(args?: Prisma.SelectSubset<T, history_readingFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$history_readingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends history_readingCreateArgs>(args: Prisma.SelectSubset<T, history_readingCreateArgs<ExtArgs>>): Prisma.Prisma__history_readingClient<runtime.Types.Result.GetResult<Prisma.$history_readingPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends history_readingCreateManyArgs>(args?: Prisma.SelectSubset<T, history_readingCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    delete<T extends history_readingDeleteArgs>(args: Prisma.SelectSubset<T, history_readingDeleteArgs<ExtArgs>>): Prisma.Prisma__history_readingClient<runtime.Types.Result.GetResult<Prisma.$history_readingPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends history_readingUpdateArgs>(args: Prisma.SelectSubset<T, history_readingUpdateArgs<ExtArgs>>): Prisma.Prisma__history_readingClient<runtime.Types.Result.GetResult<Prisma.$history_readingPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends history_readingDeleteManyArgs>(args?: Prisma.SelectSubset<T, history_readingDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends history_readingUpdateManyArgs>(args: Prisma.SelectSubset<T, history_readingUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    upsert<T extends history_readingUpsertArgs>(args: Prisma.SelectSubset<T, history_readingUpsertArgs<ExtArgs>>): Prisma.Prisma__history_readingClient<runtime.Types.Result.GetResult<Prisma.$history_readingPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends history_readingCountArgs>(args?: Prisma.Subset<T, history_readingCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], History_readingCountAggregateOutputType> : number>;
    aggregate<T extends History_readingAggregateArgs>(args: Prisma.Subset<T, History_readingAggregateArgs>): Prisma.PrismaPromise<GetHistory_readingAggregateType<T>>;
    groupBy<T extends history_readingGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: history_readingGroupByArgs['orderBy'];
    } : {
        orderBy?: history_readingGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, history_readingGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetHistory_readingGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: history_readingFieldRefs;
}
export interface Prisma__history_readingClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    users<T extends Prisma.usersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.usersDefaultArgs<ExtArgs>>): Prisma.Prisma__usersClient<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    stories<T extends Prisma.storiesDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.storiesDefaultArgs<ExtArgs>>): Prisma.Prisma__storiesClient<runtime.Types.Result.GetResult<Prisma.$storiesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    chapters<T extends Prisma.chaptersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.chaptersDefaultArgs<ExtArgs>>): Prisma.Prisma__chaptersClient<runtime.Types.Result.GetResult<Prisma.$chaptersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface history_readingFieldRefs {
    readonly id: Prisma.FieldRef<"history_reading", 'String'>;
    readonly user_id: Prisma.FieldRef<"history_reading", 'Int'>;
    readonly story_id: Prisma.FieldRef<"history_reading", 'String'>;
    readonly chapter_id: Prisma.FieldRef<"history_reading", 'String'>;
    readonly last_read_at: Prisma.FieldRef<"history_reading", 'DateTime'>;
}
export type history_readingFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.history_readingSelect<ExtArgs> | null;
    omit?: Prisma.history_readingOmit<ExtArgs> | null;
    include?: Prisma.history_readingInclude<ExtArgs> | null;
    where: Prisma.history_readingWhereUniqueInput;
};
export type history_readingFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.history_readingSelect<ExtArgs> | null;
    omit?: Prisma.history_readingOmit<ExtArgs> | null;
    include?: Prisma.history_readingInclude<ExtArgs> | null;
    where: Prisma.history_readingWhereUniqueInput;
};
export type history_readingFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type history_readingFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type history_readingFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type history_readingCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.history_readingSelect<ExtArgs> | null;
    omit?: Prisma.history_readingOmit<ExtArgs> | null;
    include?: Prisma.history_readingInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.history_readingCreateInput, Prisma.history_readingUncheckedCreateInput>;
};
export type history_readingCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.history_readingCreateManyInput | Prisma.history_readingCreateManyInput[];
    skipDuplicates?: boolean;
};
export type history_readingUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.history_readingSelect<ExtArgs> | null;
    omit?: Prisma.history_readingOmit<ExtArgs> | null;
    include?: Prisma.history_readingInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.history_readingUpdateInput, Prisma.history_readingUncheckedUpdateInput>;
    where: Prisma.history_readingWhereUniqueInput;
};
export type history_readingUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.history_readingUpdateManyMutationInput, Prisma.history_readingUncheckedUpdateManyInput>;
    where?: Prisma.history_readingWhereInput;
    limit?: number;
};
export type history_readingUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.history_readingSelect<ExtArgs> | null;
    omit?: Prisma.history_readingOmit<ExtArgs> | null;
    include?: Prisma.history_readingInclude<ExtArgs> | null;
    where: Prisma.history_readingWhereUniqueInput;
    create: Prisma.XOR<Prisma.history_readingCreateInput, Prisma.history_readingUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.history_readingUpdateInput, Prisma.history_readingUncheckedUpdateInput>;
};
export type history_readingDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.history_readingSelect<ExtArgs> | null;
    omit?: Prisma.history_readingOmit<ExtArgs> | null;
    include?: Prisma.history_readingInclude<ExtArgs> | null;
    where: Prisma.history_readingWhereUniqueInput;
};
export type history_readingDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.history_readingWhereInput;
    limit?: number;
};
export type history_readingDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.history_readingSelect<ExtArgs> | null;
    omit?: Prisma.history_readingOmit<ExtArgs> | null;
    include?: Prisma.history_readingInclude<ExtArgs> | null;
};
