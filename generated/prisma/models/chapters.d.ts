import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type chaptersModel = runtime.Types.Result.DefaultSelection<Prisma.$chaptersPayload>;
export type AggregateChapters = {
    _count: ChaptersCountAggregateOutputType | null;
    _avg: ChaptersAvgAggregateOutputType | null;
    _sum: ChaptersSumAggregateOutputType | null;
    _min: ChaptersMinAggregateOutputType | null;
    _max: ChaptersMaxAggregateOutputType | null;
};
export type ChaptersAvgAggregateOutputType = {
    number: number | null;
};
export type ChaptersSumAggregateOutputType = {
    number: number | null;
};
export type ChaptersMinAggregateOutputType = {
    id: string | null;
    story_id: string | null;
    number: number | null;
    title: string | null;
    created_at: Date | null;
    last_updated: Date | null;
    content: string | null;
};
export type ChaptersMaxAggregateOutputType = {
    id: string | null;
    story_id: string | null;
    number: number | null;
    title: string | null;
    created_at: Date | null;
    last_updated: Date | null;
    content: string | null;
};
export type ChaptersCountAggregateOutputType = {
    id: number;
    story_id: number;
    number: number;
    title: number;
    pages: number;
    created_at: number;
    last_updated: number;
    content: number;
    _all: number;
};
export type ChaptersAvgAggregateInputType = {
    number?: true;
};
export type ChaptersSumAggregateInputType = {
    number?: true;
};
export type ChaptersMinAggregateInputType = {
    id?: true;
    story_id?: true;
    number?: true;
    title?: true;
    created_at?: true;
    last_updated?: true;
    content?: true;
};
export type ChaptersMaxAggregateInputType = {
    id?: true;
    story_id?: true;
    number?: true;
    title?: true;
    created_at?: true;
    last_updated?: true;
    content?: true;
};
export type ChaptersCountAggregateInputType = {
    id?: true;
    story_id?: true;
    number?: true;
    title?: true;
    pages?: true;
    created_at?: true;
    last_updated?: true;
    content?: true;
    _all?: true;
};
export type ChaptersAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.chaptersWhereInput;
    orderBy?: Prisma.chaptersOrderByWithRelationInput | Prisma.chaptersOrderByWithRelationInput[];
    cursor?: Prisma.chaptersWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ChaptersCountAggregateInputType;
    _avg?: ChaptersAvgAggregateInputType;
    _sum?: ChaptersSumAggregateInputType;
    _min?: ChaptersMinAggregateInputType;
    _max?: ChaptersMaxAggregateInputType;
};
export type GetChaptersAggregateType<T extends ChaptersAggregateArgs> = {
    [P in keyof T & keyof AggregateChapters]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateChapters[P]> : Prisma.GetScalarType<T[P], AggregateChapters[P]>;
};
export type chaptersGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.chaptersWhereInput;
    orderBy?: Prisma.chaptersOrderByWithAggregationInput | Prisma.chaptersOrderByWithAggregationInput[];
    by: Prisma.ChaptersScalarFieldEnum[] | Prisma.ChaptersScalarFieldEnum;
    having?: Prisma.chaptersScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ChaptersCountAggregateInputType | true;
    _avg?: ChaptersAvgAggregateInputType;
    _sum?: ChaptersSumAggregateInputType;
    _min?: ChaptersMinAggregateInputType;
    _max?: ChaptersMaxAggregateInputType;
};
export type ChaptersGroupByOutputType = {
    id: string;
    story_id: string;
    number: number;
    title: string | null;
    pages: runtime.JsonValue;
    created_at: Date | null;
    last_updated: Date | null;
    content: string;
    _count: ChaptersCountAggregateOutputType | null;
    _avg: ChaptersAvgAggregateOutputType | null;
    _sum: ChaptersSumAggregateOutputType | null;
    _min: ChaptersMinAggregateOutputType | null;
    _max: ChaptersMaxAggregateOutputType | null;
};
export type GetChaptersGroupByPayload<T extends chaptersGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ChaptersGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ChaptersGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ChaptersGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ChaptersGroupByOutputType[P]>;
}>>;
export type chaptersWhereInput = {
    AND?: Prisma.chaptersWhereInput | Prisma.chaptersWhereInput[];
    OR?: Prisma.chaptersWhereInput[];
    NOT?: Prisma.chaptersWhereInput | Prisma.chaptersWhereInput[];
    id?: Prisma.StringFilter<"chapters"> | string;
    story_id?: Prisma.StringFilter<"chapters"> | string;
    number?: Prisma.IntFilter<"chapters"> | number;
    title?: Prisma.StringNullableFilter<"chapters"> | string | null;
    pages?: Prisma.JsonFilter<"chapters">;
    created_at?: Prisma.DateTimeNullableFilter<"chapters"> | Date | string | null;
    last_updated?: Prisma.DateTimeNullableFilter<"chapters"> | Date | string | null;
    content?: Prisma.StringFilter<"chapters"> | string;
    stories?: Prisma.XOR<Prisma.StoriesScalarRelationFilter, Prisma.storiesWhereInput>;
    history_reading?: Prisma.History_readingListRelationFilter;
    notifications?: Prisma.NotificationsListRelationFilter;
};
export type chaptersOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    story_id?: Prisma.SortOrder;
    number?: Prisma.SortOrder;
    title?: Prisma.SortOrderInput | Prisma.SortOrder;
    pages?: Prisma.SortOrder;
    created_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    last_updated?: Prisma.SortOrderInput | Prisma.SortOrder;
    content?: Prisma.SortOrder;
    stories?: Prisma.storiesOrderByWithRelationInput;
    history_reading?: Prisma.history_readingOrderByRelationAggregateInput;
    notifications?: Prisma.notificationsOrderByRelationAggregateInput;
    _relevance?: Prisma.chaptersOrderByRelevanceInput;
};
export type chaptersWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    story_id_number?: Prisma.chaptersStory_idNumberCompoundUniqueInput;
    AND?: Prisma.chaptersWhereInput | Prisma.chaptersWhereInput[];
    OR?: Prisma.chaptersWhereInput[];
    NOT?: Prisma.chaptersWhereInput | Prisma.chaptersWhereInput[];
    story_id?: Prisma.StringFilter<"chapters"> | string;
    number?: Prisma.IntFilter<"chapters"> | number;
    title?: Prisma.StringNullableFilter<"chapters"> | string | null;
    pages?: Prisma.JsonFilter<"chapters">;
    created_at?: Prisma.DateTimeNullableFilter<"chapters"> | Date | string | null;
    last_updated?: Prisma.DateTimeNullableFilter<"chapters"> | Date | string | null;
    content?: Prisma.StringFilter<"chapters"> | string;
    stories?: Prisma.XOR<Prisma.StoriesScalarRelationFilter, Prisma.storiesWhereInput>;
    history_reading?: Prisma.History_readingListRelationFilter;
    notifications?: Prisma.NotificationsListRelationFilter;
}, "id" | "story_id_number">;
export type chaptersOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    story_id?: Prisma.SortOrder;
    number?: Prisma.SortOrder;
    title?: Prisma.SortOrderInput | Prisma.SortOrder;
    pages?: Prisma.SortOrder;
    created_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    last_updated?: Prisma.SortOrderInput | Prisma.SortOrder;
    content?: Prisma.SortOrder;
    _count?: Prisma.chaptersCountOrderByAggregateInput;
    _avg?: Prisma.chaptersAvgOrderByAggregateInput;
    _max?: Prisma.chaptersMaxOrderByAggregateInput;
    _min?: Prisma.chaptersMinOrderByAggregateInput;
    _sum?: Prisma.chaptersSumOrderByAggregateInput;
};
export type chaptersScalarWhereWithAggregatesInput = {
    AND?: Prisma.chaptersScalarWhereWithAggregatesInput | Prisma.chaptersScalarWhereWithAggregatesInput[];
    OR?: Prisma.chaptersScalarWhereWithAggregatesInput[];
    NOT?: Prisma.chaptersScalarWhereWithAggregatesInput | Prisma.chaptersScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"chapters"> | string;
    story_id?: Prisma.StringWithAggregatesFilter<"chapters"> | string;
    number?: Prisma.IntWithAggregatesFilter<"chapters"> | number;
    title?: Prisma.StringNullableWithAggregatesFilter<"chapters"> | string | null;
    pages?: Prisma.JsonWithAggregatesFilter<"chapters">;
    created_at?: Prisma.DateTimeNullableWithAggregatesFilter<"chapters"> | Date | string | null;
    last_updated?: Prisma.DateTimeNullableWithAggregatesFilter<"chapters"> | Date | string | null;
    content?: Prisma.StringWithAggregatesFilter<"chapters"> | string;
};
export type chaptersCreateInput = {
    id: string;
    number: number;
    title?: string | null;
    pages: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string | null;
    last_updated?: Date | string | null;
    content: string;
    stories: Prisma.storiesCreateNestedOneWithoutChaptersInput;
    history_reading?: Prisma.history_readingCreateNestedManyWithoutChaptersInput;
    notifications?: Prisma.notificationsCreateNestedManyWithoutChaptersInput;
};
export type chaptersUncheckedCreateInput = {
    id: string;
    story_id: string;
    number: number;
    title?: string | null;
    pages: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string | null;
    last_updated?: Date | string | null;
    content: string;
    history_reading?: Prisma.history_readingUncheckedCreateNestedManyWithoutChaptersInput;
    notifications?: Prisma.notificationsUncheckedCreateNestedManyWithoutChaptersInput;
};
export type chaptersUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    number?: Prisma.IntFieldUpdateOperationsInput | number;
    title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pages?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    last_updated?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    stories?: Prisma.storiesUpdateOneRequiredWithoutChaptersNestedInput;
    history_reading?: Prisma.history_readingUpdateManyWithoutChaptersNestedInput;
    notifications?: Prisma.notificationsUpdateManyWithoutChaptersNestedInput;
};
export type chaptersUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    story_id?: Prisma.StringFieldUpdateOperationsInput | string;
    number?: Prisma.IntFieldUpdateOperationsInput | number;
    title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pages?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    last_updated?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    history_reading?: Prisma.history_readingUncheckedUpdateManyWithoutChaptersNestedInput;
    notifications?: Prisma.notificationsUncheckedUpdateManyWithoutChaptersNestedInput;
};
export type chaptersCreateManyInput = {
    id: string;
    story_id: string;
    number: number;
    title?: string | null;
    pages: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string | null;
    last_updated?: Date | string | null;
    content: string;
};
export type chaptersUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    number?: Prisma.IntFieldUpdateOperationsInput | number;
    title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pages?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    last_updated?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type chaptersUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    story_id?: Prisma.StringFieldUpdateOperationsInput | string;
    number?: Prisma.IntFieldUpdateOperationsInput | number;
    title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pages?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    last_updated?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type chaptersOrderByRelevanceInput = {
    fields: Prisma.chaptersOrderByRelevanceFieldEnum | Prisma.chaptersOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type chaptersStory_idNumberCompoundUniqueInput = {
    story_id: string;
    number: number;
};
export type chaptersCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    story_id?: Prisma.SortOrder;
    number?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    pages?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    last_updated?: Prisma.SortOrder;
    content?: Prisma.SortOrder;
};
export type chaptersAvgOrderByAggregateInput = {
    number?: Prisma.SortOrder;
};
export type chaptersMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    story_id?: Prisma.SortOrder;
    number?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    last_updated?: Prisma.SortOrder;
    content?: Prisma.SortOrder;
};
export type chaptersMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    story_id?: Prisma.SortOrder;
    number?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    last_updated?: Prisma.SortOrder;
    content?: Prisma.SortOrder;
};
export type chaptersSumOrderByAggregateInput = {
    number?: Prisma.SortOrder;
};
export type ChaptersListRelationFilter = {
    every?: Prisma.chaptersWhereInput;
    some?: Prisma.chaptersWhereInput;
    none?: Prisma.chaptersWhereInput;
};
export type chaptersOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ChaptersScalarRelationFilter = {
    is?: Prisma.chaptersWhereInput;
    isNot?: Prisma.chaptersWhereInput;
};
export type ChaptersNullableScalarRelationFilter = {
    is?: Prisma.chaptersWhereInput | null;
    isNot?: Prisma.chaptersWhereInput | null;
};
export type StringFieldUpdateOperationsInput = {
    set?: string;
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null;
};
export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null;
};
export type chaptersCreateNestedManyWithoutStoriesInput = {
    create?: Prisma.XOR<Prisma.chaptersCreateWithoutStoriesInput, Prisma.chaptersUncheckedCreateWithoutStoriesInput> | Prisma.chaptersCreateWithoutStoriesInput[] | Prisma.chaptersUncheckedCreateWithoutStoriesInput[];
    connectOrCreate?: Prisma.chaptersCreateOrConnectWithoutStoriesInput | Prisma.chaptersCreateOrConnectWithoutStoriesInput[];
    createMany?: Prisma.chaptersCreateManyStoriesInputEnvelope;
    connect?: Prisma.chaptersWhereUniqueInput | Prisma.chaptersWhereUniqueInput[];
};
export type chaptersUncheckedCreateNestedManyWithoutStoriesInput = {
    create?: Prisma.XOR<Prisma.chaptersCreateWithoutStoriesInput, Prisma.chaptersUncheckedCreateWithoutStoriesInput> | Prisma.chaptersCreateWithoutStoriesInput[] | Prisma.chaptersUncheckedCreateWithoutStoriesInput[];
    connectOrCreate?: Prisma.chaptersCreateOrConnectWithoutStoriesInput | Prisma.chaptersCreateOrConnectWithoutStoriesInput[];
    createMany?: Prisma.chaptersCreateManyStoriesInputEnvelope;
    connect?: Prisma.chaptersWhereUniqueInput | Prisma.chaptersWhereUniqueInput[];
};
export type chaptersUpdateManyWithoutStoriesNestedInput = {
    create?: Prisma.XOR<Prisma.chaptersCreateWithoutStoriesInput, Prisma.chaptersUncheckedCreateWithoutStoriesInput> | Prisma.chaptersCreateWithoutStoriesInput[] | Prisma.chaptersUncheckedCreateWithoutStoriesInput[];
    connectOrCreate?: Prisma.chaptersCreateOrConnectWithoutStoriesInput | Prisma.chaptersCreateOrConnectWithoutStoriesInput[];
    upsert?: Prisma.chaptersUpsertWithWhereUniqueWithoutStoriesInput | Prisma.chaptersUpsertWithWhereUniqueWithoutStoriesInput[];
    createMany?: Prisma.chaptersCreateManyStoriesInputEnvelope;
    set?: Prisma.chaptersWhereUniqueInput | Prisma.chaptersWhereUniqueInput[];
    disconnect?: Prisma.chaptersWhereUniqueInput | Prisma.chaptersWhereUniqueInput[];
    delete?: Prisma.chaptersWhereUniqueInput | Prisma.chaptersWhereUniqueInput[];
    connect?: Prisma.chaptersWhereUniqueInput | Prisma.chaptersWhereUniqueInput[];
    update?: Prisma.chaptersUpdateWithWhereUniqueWithoutStoriesInput | Prisma.chaptersUpdateWithWhereUniqueWithoutStoriesInput[];
    updateMany?: Prisma.chaptersUpdateManyWithWhereWithoutStoriesInput | Prisma.chaptersUpdateManyWithWhereWithoutStoriesInput[];
    deleteMany?: Prisma.chaptersScalarWhereInput | Prisma.chaptersScalarWhereInput[];
};
export type chaptersUncheckedUpdateManyWithoutStoriesNestedInput = {
    create?: Prisma.XOR<Prisma.chaptersCreateWithoutStoriesInput, Prisma.chaptersUncheckedCreateWithoutStoriesInput> | Prisma.chaptersCreateWithoutStoriesInput[] | Prisma.chaptersUncheckedCreateWithoutStoriesInput[];
    connectOrCreate?: Prisma.chaptersCreateOrConnectWithoutStoriesInput | Prisma.chaptersCreateOrConnectWithoutStoriesInput[];
    upsert?: Prisma.chaptersUpsertWithWhereUniqueWithoutStoriesInput | Prisma.chaptersUpsertWithWhereUniqueWithoutStoriesInput[];
    createMany?: Prisma.chaptersCreateManyStoriesInputEnvelope;
    set?: Prisma.chaptersWhereUniqueInput | Prisma.chaptersWhereUniqueInput[];
    disconnect?: Prisma.chaptersWhereUniqueInput | Prisma.chaptersWhereUniqueInput[];
    delete?: Prisma.chaptersWhereUniqueInput | Prisma.chaptersWhereUniqueInput[];
    connect?: Prisma.chaptersWhereUniqueInput | Prisma.chaptersWhereUniqueInput[];
    update?: Prisma.chaptersUpdateWithWhereUniqueWithoutStoriesInput | Prisma.chaptersUpdateWithWhereUniqueWithoutStoriesInput[];
    updateMany?: Prisma.chaptersUpdateManyWithWhereWithoutStoriesInput | Prisma.chaptersUpdateManyWithWhereWithoutStoriesInput[];
    deleteMany?: Prisma.chaptersScalarWhereInput | Prisma.chaptersScalarWhereInput[];
};
export type chaptersCreateNestedOneWithoutHistory_readingInput = {
    create?: Prisma.XOR<Prisma.chaptersCreateWithoutHistory_readingInput, Prisma.chaptersUncheckedCreateWithoutHistory_readingInput>;
    connectOrCreate?: Prisma.chaptersCreateOrConnectWithoutHistory_readingInput;
    connect?: Prisma.chaptersWhereUniqueInput;
};
export type chaptersUpdateOneRequiredWithoutHistory_readingNestedInput = {
    create?: Prisma.XOR<Prisma.chaptersCreateWithoutHistory_readingInput, Prisma.chaptersUncheckedCreateWithoutHistory_readingInput>;
    connectOrCreate?: Prisma.chaptersCreateOrConnectWithoutHistory_readingInput;
    upsert?: Prisma.chaptersUpsertWithoutHistory_readingInput;
    connect?: Prisma.chaptersWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.chaptersUpdateToOneWithWhereWithoutHistory_readingInput, Prisma.chaptersUpdateWithoutHistory_readingInput>, Prisma.chaptersUncheckedUpdateWithoutHistory_readingInput>;
};
export type chaptersCreateNestedOneWithoutNotificationsInput = {
    create?: Prisma.XOR<Prisma.chaptersCreateWithoutNotificationsInput, Prisma.chaptersUncheckedCreateWithoutNotificationsInput>;
    connectOrCreate?: Prisma.chaptersCreateOrConnectWithoutNotificationsInput;
    connect?: Prisma.chaptersWhereUniqueInput;
};
export type chaptersUpdateOneWithoutNotificationsNestedInput = {
    create?: Prisma.XOR<Prisma.chaptersCreateWithoutNotificationsInput, Prisma.chaptersUncheckedCreateWithoutNotificationsInput>;
    connectOrCreate?: Prisma.chaptersCreateOrConnectWithoutNotificationsInput;
    upsert?: Prisma.chaptersUpsertWithoutNotificationsInput;
    disconnect?: Prisma.chaptersWhereInput | boolean;
    delete?: Prisma.chaptersWhereInput | boolean;
    connect?: Prisma.chaptersWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.chaptersUpdateToOneWithWhereWithoutNotificationsInput, Prisma.chaptersUpdateWithoutNotificationsInput>, Prisma.chaptersUncheckedUpdateWithoutNotificationsInput>;
};
export type chaptersCreateWithoutStoriesInput = {
    id: string;
    number: number;
    title?: string | null;
    pages: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string | null;
    last_updated?: Date | string | null;
    content: string;
    history_reading?: Prisma.history_readingCreateNestedManyWithoutChaptersInput;
    notifications?: Prisma.notificationsCreateNestedManyWithoutChaptersInput;
};
export type chaptersUncheckedCreateWithoutStoriesInput = {
    id: string;
    number: number;
    title?: string | null;
    pages: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string | null;
    last_updated?: Date | string | null;
    content: string;
    history_reading?: Prisma.history_readingUncheckedCreateNestedManyWithoutChaptersInput;
    notifications?: Prisma.notificationsUncheckedCreateNestedManyWithoutChaptersInput;
};
export type chaptersCreateOrConnectWithoutStoriesInput = {
    where: Prisma.chaptersWhereUniqueInput;
    create: Prisma.XOR<Prisma.chaptersCreateWithoutStoriesInput, Prisma.chaptersUncheckedCreateWithoutStoriesInput>;
};
export type chaptersCreateManyStoriesInputEnvelope = {
    data: Prisma.chaptersCreateManyStoriesInput | Prisma.chaptersCreateManyStoriesInput[];
    skipDuplicates?: boolean;
};
export type chaptersUpsertWithWhereUniqueWithoutStoriesInput = {
    where: Prisma.chaptersWhereUniqueInput;
    update: Prisma.XOR<Prisma.chaptersUpdateWithoutStoriesInput, Prisma.chaptersUncheckedUpdateWithoutStoriesInput>;
    create: Prisma.XOR<Prisma.chaptersCreateWithoutStoriesInput, Prisma.chaptersUncheckedCreateWithoutStoriesInput>;
};
export type chaptersUpdateWithWhereUniqueWithoutStoriesInput = {
    where: Prisma.chaptersWhereUniqueInput;
    data: Prisma.XOR<Prisma.chaptersUpdateWithoutStoriesInput, Prisma.chaptersUncheckedUpdateWithoutStoriesInput>;
};
export type chaptersUpdateManyWithWhereWithoutStoriesInput = {
    where: Prisma.chaptersScalarWhereInput;
    data: Prisma.XOR<Prisma.chaptersUpdateManyMutationInput, Prisma.chaptersUncheckedUpdateManyWithoutStoriesInput>;
};
export type chaptersScalarWhereInput = {
    AND?: Prisma.chaptersScalarWhereInput | Prisma.chaptersScalarWhereInput[];
    OR?: Prisma.chaptersScalarWhereInput[];
    NOT?: Prisma.chaptersScalarWhereInput | Prisma.chaptersScalarWhereInput[];
    id?: Prisma.StringFilter<"chapters"> | string;
    story_id?: Prisma.StringFilter<"chapters"> | string;
    number?: Prisma.IntFilter<"chapters"> | number;
    title?: Prisma.StringNullableFilter<"chapters"> | string | null;
    pages?: Prisma.JsonFilter<"chapters">;
    created_at?: Prisma.DateTimeNullableFilter<"chapters"> | Date | string | null;
    last_updated?: Prisma.DateTimeNullableFilter<"chapters"> | Date | string | null;
    content?: Prisma.StringFilter<"chapters"> | string;
};
export type chaptersCreateWithoutHistory_readingInput = {
    id: string;
    number: number;
    title?: string | null;
    pages: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string | null;
    last_updated?: Date | string | null;
    content: string;
    stories: Prisma.storiesCreateNestedOneWithoutChaptersInput;
    notifications?: Prisma.notificationsCreateNestedManyWithoutChaptersInput;
};
export type chaptersUncheckedCreateWithoutHistory_readingInput = {
    id: string;
    story_id: string;
    number: number;
    title?: string | null;
    pages: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string | null;
    last_updated?: Date | string | null;
    content: string;
    notifications?: Prisma.notificationsUncheckedCreateNestedManyWithoutChaptersInput;
};
export type chaptersCreateOrConnectWithoutHistory_readingInput = {
    where: Prisma.chaptersWhereUniqueInput;
    create: Prisma.XOR<Prisma.chaptersCreateWithoutHistory_readingInput, Prisma.chaptersUncheckedCreateWithoutHistory_readingInput>;
};
export type chaptersUpsertWithoutHistory_readingInput = {
    update: Prisma.XOR<Prisma.chaptersUpdateWithoutHistory_readingInput, Prisma.chaptersUncheckedUpdateWithoutHistory_readingInput>;
    create: Prisma.XOR<Prisma.chaptersCreateWithoutHistory_readingInput, Prisma.chaptersUncheckedCreateWithoutHistory_readingInput>;
    where?: Prisma.chaptersWhereInput;
};
export type chaptersUpdateToOneWithWhereWithoutHistory_readingInput = {
    where?: Prisma.chaptersWhereInput;
    data: Prisma.XOR<Prisma.chaptersUpdateWithoutHistory_readingInput, Prisma.chaptersUncheckedUpdateWithoutHistory_readingInput>;
};
export type chaptersUpdateWithoutHistory_readingInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    number?: Prisma.IntFieldUpdateOperationsInput | number;
    title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pages?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    last_updated?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    stories?: Prisma.storiesUpdateOneRequiredWithoutChaptersNestedInput;
    notifications?: Prisma.notificationsUpdateManyWithoutChaptersNestedInput;
};
export type chaptersUncheckedUpdateWithoutHistory_readingInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    story_id?: Prisma.StringFieldUpdateOperationsInput | string;
    number?: Prisma.IntFieldUpdateOperationsInput | number;
    title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pages?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    last_updated?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    notifications?: Prisma.notificationsUncheckedUpdateManyWithoutChaptersNestedInput;
};
export type chaptersCreateWithoutNotificationsInput = {
    id: string;
    number: number;
    title?: string | null;
    pages: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string | null;
    last_updated?: Date | string | null;
    content: string;
    stories: Prisma.storiesCreateNestedOneWithoutChaptersInput;
    history_reading?: Prisma.history_readingCreateNestedManyWithoutChaptersInput;
};
export type chaptersUncheckedCreateWithoutNotificationsInput = {
    id: string;
    story_id: string;
    number: number;
    title?: string | null;
    pages: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string | null;
    last_updated?: Date | string | null;
    content: string;
    history_reading?: Prisma.history_readingUncheckedCreateNestedManyWithoutChaptersInput;
};
export type chaptersCreateOrConnectWithoutNotificationsInput = {
    where: Prisma.chaptersWhereUniqueInput;
    create: Prisma.XOR<Prisma.chaptersCreateWithoutNotificationsInput, Prisma.chaptersUncheckedCreateWithoutNotificationsInput>;
};
export type chaptersUpsertWithoutNotificationsInput = {
    update: Prisma.XOR<Prisma.chaptersUpdateWithoutNotificationsInput, Prisma.chaptersUncheckedUpdateWithoutNotificationsInput>;
    create: Prisma.XOR<Prisma.chaptersCreateWithoutNotificationsInput, Prisma.chaptersUncheckedCreateWithoutNotificationsInput>;
    where?: Prisma.chaptersWhereInput;
};
export type chaptersUpdateToOneWithWhereWithoutNotificationsInput = {
    where?: Prisma.chaptersWhereInput;
    data: Prisma.XOR<Prisma.chaptersUpdateWithoutNotificationsInput, Prisma.chaptersUncheckedUpdateWithoutNotificationsInput>;
};
export type chaptersUpdateWithoutNotificationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    number?: Prisma.IntFieldUpdateOperationsInput | number;
    title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pages?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    last_updated?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    stories?: Prisma.storiesUpdateOneRequiredWithoutChaptersNestedInput;
    history_reading?: Prisma.history_readingUpdateManyWithoutChaptersNestedInput;
};
export type chaptersUncheckedUpdateWithoutNotificationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    story_id?: Prisma.StringFieldUpdateOperationsInput | string;
    number?: Prisma.IntFieldUpdateOperationsInput | number;
    title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pages?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    last_updated?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    history_reading?: Prisma.history_readingUncheckedUpdateManyWithoutChaptersNestedInput;
};
export type chaptersCreateManyStoriesInput = {
    id: string;
    number: number;
    title?: string | null;
    pages: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string | null;
    last_updated?: Date | string | null;
    content: string;
};
export type chaptersUpdateWithoutStoriesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    number?: Prisma.IntFieldUpdateOperationsInput | number;
    title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pages?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    last_updated?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    history_reading?: Prisma.history_readingUpdateManyWithoutChaptersNestedInput;
    notifications?: Prisma.notificationsUpdateManyWithoutChaptersNestedInput;
};
export type chaptersUncheckedUpdateWithoutStoriesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    number?: Prisma.IntFieldUpdateOperationsInput | number;
    title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pages?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    last_updated?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    history_reading?: Prisma.history_readingUncheckedUpdateManyWithoutChaptersNestedInput;
    notifications?: Prisma.notificationsUncheckedUpdateManyWithoutChaptersNestedInput;
};
export type chaptersUncheckedUpdateManyWithoutStoriesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    number?: Prisma.IntFieldUpdateOperationsInput | number;
    title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pages?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    last_updated?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ChaptersCountOutputType = {
    history_reading: number;
    notifications: number;
};
export type ChaptersCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    history_reading?: boolean | ChaptersCountOutputTypeCountHistory_readingArgs;
    notifications?: boolean | ChaptersCountOutputTypeCountNotificationsArgs;
};
export type ChaptersCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChaptersCountOutputTypeSelect<ExtArgs> | null;
};
export type ChaptersCountOutputTypeCountHistory_readingArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.history_readingWhereInput;
};
export type ChaptersCountOutputTypeCountNotificationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.notificationsWhereInput;
};
export type chaptersSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    story_id?: boolean;
    number?: boolean;
    title?: boolean;
    pages?: boolean;
    created_at?: boolean;
    last_updated?: boolean;
    content?: boolean;
    stories?: boolean | Prisma.storiesDefaultArgs<ExtArgs>;
    history_reading?: boolean | Prisma.chapters$history_readingArgs<ExtArgs>;
    notifications?: boolean | Prisma.chapters$notificationsArgs<ExtArgs>;
    _count?: boolean | Prisma.ChaptersCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["chapters"]>;
export type chaptersSelectScalar = {
    id?: boolean;
    story_id?: boolean;
    number?: boolean;
    title?: boolean;
    pages?: boolean;
    created_at?: boolean;
    last_updated?: boolean;
    content?: boolean;
};
export type chaptersOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "story_id" | "number" | "title" | "pages" | "created_at" | "last_updated" | "content", ExtArgs["result"]["chapters"]>;
export type chaptersInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    stories?: boolean | Prisma.storiesDefaultArgs<ExtArgs>;
    history_reading?: boolean | Prisma.chapters$history_readingArgs<ExtArgs>;
    notifications?: boolean | Prisma.chapters$notificationsArgs<ExtArgs>;
    _count?: boolean | Prisma.ChaptersCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $chaptersPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "chapters";
    objects: {
        stories: Prisma.$storiesPayload<ExtArgs>;
        history_reading: Prisma.$history_readingPayload<ExtArgs>[];
        notifications: Prisma.$notificationsPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        story_id: string;
        number: number;
        title: string | null;
        pages: runtime.JsonValue;
        created_at: Date | null;
        last_updated: Date | null;
        content: string;
    }, ExtArgs["result"]["chapters"]>;
    composites: {};
};
export type chaptersGetPayload<S extends boolean | null | undefined | chaptersDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$chaptersPayload, S>;
export type chaptersCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<chaptersFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ChaptersCountAggregateInputType | true;
};
export interface chaptersDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['chapters'];
        meta: {
            name: 'chapters';
        };
    };
    findUnique<T extends chaptersFindUniqueArgs>(args: Prisma.SelectSubset<T, chaptersFindUniqueArgs<ExtArgs>>): Prisma.Prisma__chaptersClient<runtime.Types.Result.GetResult<Prisma.$chaptersPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends chaptersFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, chaptersFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__chaptersClient<runtime.Types.Result.GetResult<Prisma.$chaptersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends chaptersFindFirstArgs>(args?: Prisma.SelectSubset<T, chaptersFindFirstArgs<ExtArgs>>): Prisma.Prisma__chaptersClient<runtime.Types.Result.GetResult<Prisma.$chaptersPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends chaptersFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, chaptersFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__chaptersClient<runtime.Types.Result.GetResult<Prisma.$chaptersPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends chaptersFindManyArgs>(args?: Prisma.SelectSubset<T, chaptersFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$chaptersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends chaptersCreateArgs>(args: Prisma.SelectSubset<T, chaptersCreateArgs<ExtArgs>>): Prisma.Prisma__chaptersClient<runtime.Types.Result.GetResult<Prisma.$chaptersPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends chaptersCreateManyArgs>(args?: Prisma.SelectSubset<T, chaptersCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    delete<T extends chaptersDeleteArgs>(args: Prisma.SelectSubset<T, chaptersDeleteArgs<ExtArgs>>): Prisma.Prisma__chaptersClient<runtime.Types.Result.GetResult<Prisma.$chaptersPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends chaptersUpdateArgs>(args: Prisma.SelectSubset<T, chaptersUpdateArgs<ExtArgs>>): Prisma.Prisma__chaptersClient<runtime.Types.Result.GetResult<Prisma.$chaptersPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends chaptersDeleteManyArgs>(args?: Prisma.SelectSubset<T, chaptersDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends chaptersUpdateManyArgs>(args: Prisma.SelectSubset<T, chaptersUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    upsert<T extends chaptersUpsertArgs>(args: Prisma.SelectSubset<T, chaptersUpsertArgs<ExtArgs>>): Prisma.Prisma__chaptersClient<runtime.Types.Result.GetResult<Prisma.$chaptersPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends chaptersCountArgs>(args?: Prisma.Subset<T, chaptersCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ChaptersCountAggregateOutputType> : number>;
    aggregate<T extends ChaptersAggregateArgs>(args: Prisma.Subset<T, ChaptersAggregateArgs>): Prisma.PrismaPromise<GetChaptersAggregateType<T>>;
    groupBy<T extends chaptersGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: chaptersGroupByArgs['orderBy'];
    } : {
        orderBy?: chaptersGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, chaptersGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetChaptersGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: chaptersFieldRefs;
}
export interface Prisma__chaptersClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    stories<T extends Prisma.storiesDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.storiesDefaultArgs<ExtArgs>>): Prisma.Prisma__storiesClient<runtime.Types.Result.GetResult<Prisma.$storiesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    history_reading<T extends Prisma.chapters$history_readingArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.chapters$history_readingArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$history_readingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    notifications<T extends Prisma.chapters$notificationsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.chapters$notificationsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface chaptersFieldRefs {
    readonly id: Prisma.FieldRef<"chapters", 'String'>;
    readonly story_id: Prisma.FieldRef<"chapters", 'String'>;
    readonly number: Prisma.FieldRef<"chapters", 'Int'>;
    readonly title: Prisma.FieldRef<"chapters", 'String'>;
    readonly pages: Prisma.FieldRef<"chapters", 'Json'>;
    readonly created_at: Prisma.FieldRef<"chapters", 'DateTime'>;
    readonly last_updated: Prisma.FieldRef<"chapters", 'DateTime'>;
    readonly content: Prisma.FieldRef<"chapters", 'String'>;
}
export type chaptersFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.chaptersSelect<ExtArgs> | null;
    omit?: Prisma.chaptersOmit<ExtArgs> | null;
    include?: Prisma.chaptersInclude<ExtArgs> | null;
    where: Prisma.chaptersWhereUniqueInput;
};
export type chaptersFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.chaptersSelect<ExtArgs> | null;
    omit?: Prisma.chaptersOmit<ExtArgs> | null;
    include?: Prisma.chaptersInclude<ExtArgs> | null;
    where: Prisma.chaptersWhereUniqueInput;
};
export type chaptersFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.chaptersSelect<ExtArgs> | null;
    omit?: Prisma.chaptersOmit<ExtArgs> | null;
    include?: Prisma.chaptersInclude<ExtArgs> | null;
    where?: Prisma.chaptersWhereInput;
    orderBy?: Prisma.chaptersOrderByWithRelationInput | Prisma.chaptersOrderByWithRelationInput[];
    cursor?: Prisma.chaptersWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ChaptersScalarFieldEnum | Prisma.ChaptersScalarFieldEnum[];
};
export type chaptersFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.chaptersSelect<ExtArgs> | null;
    omit?: Prisma.chaptersOmit<ExtArgs> | null;
    include?: Prisma.chaptersInclude<ExtArgs> | null;
    where?: Prisma.chaptersWhereInput;
    orderBy?: Prisma.chaptersOrderByWithRelationInput | Prisma.chaptersOrderByWithRelationInput[];
    cursor?: Prisma.chaptersWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ChaptersScalarFieldEnum | Prisma.ChaptersScalarFieldEnum[];
};
export type chaptersFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.chaptersSelect<ExtArgs> | null;
    omit?: Prisma.chaptersOmit<ExtArgs> | null;
    include?: Prisma.chaptersInclude<ExtArgs> | null;
    where?: Prisma.chaptersWhereInput;
    orderBy?: Prisma.chaptersOrderByWithRelationInput | Prisma.chaptersOrderByWithRelationInput[];
    cursor?: Prisma.chaptersWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ChaptersScalarFieldEnum | Prisma.ChaptersScalarFieldEnum[];
};
export type chaptersCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.chaptersSelect<ExtArgs> | null;
    omit?: Prisma.chaptersOmit<ExtArgs> | null;
    include?: Prisma.chaptersInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.chaptersCreateInput, Prisma.chaptersUncheckedCreateInput>;
};
export type chaptersCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.chaptersCreateManyInput | Prisma.chaptersCreateManyInput[];
    skipDuplicates?: boolean;
};
export type chaptersUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.chaptersSelect<ExtArgs> | null;
    omit?: Prisma.chaptersOmit<ExtArgs> | null;
    include?: Prisma.chaptersInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.chaptersUpdateInput, Prisma.chaptersUncheckedUpdateInput>;
    where: Prisma.chaptersWhereUniqueInput;
};
export type chaptersUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.chaptersUpdateManyMutationInput, Prisma.chaptersUncheckedUpdateManyInput>;
    where?: Prisma.chaptersWhereInput;
    limit?: number;
};
export type chaptersUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.chaptersSelect<ExtArgs> | null;
    omit?: Prisma.chaptersOmit<ExtArgs> | null;
    include?: Prisma.chaptersInclude<ExtArgs> | null;
    where: Prisma.chaptersWhereUniqueInput;
    create: Prisma.XOR<Prisma.chaptersCreateInput, Prisma.chaptersUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.chaptersUpdateInput, Prisma.chaptersUncheckedUpdateInput>;
};
export type chaptersDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.chaptersSelect<ExtArgs> | null;
    omit?: Prisma.chaptersOmit<ExtArgs> | null;
    include?: Prisma.chaptersInclude<ExtArgs> | null;
    where: Prisma.chaptersWhereUniqueInput;
};
export type chaptersDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.chaptersWhereInput;
    limit?: number;
};
export type chapters$history_readingArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type chapters$notificationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type chaptersDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.chaptersSelect<ExtArgs> | null;
    omit?: Prisma.chaptersOmit<ExtArgs> | null;
    include?: Prisma.chaptersInclude<ExtArgs> | null;
};
