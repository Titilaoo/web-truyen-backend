import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type story_genresModel = runtime.Types.Result.DefaultSelection<Prisma.$story_genresPayload>;
export type AggregateStory_genres = {
    _count: Story_genresCountAggregateOutputType | null;
    _min: Story_genresMinAggregateOutputType | null;
    _max: Story_genresMaxAggregateOutputType | null;
};
export type Story_genresMinAggregateOutputType = {
    id: string | null;
    story_id: string | null;
    genre_id: string | null;
};
export type Story_genresMaxAggregateOutputType = {
    id: string | null;
    story_id: string | null;
    genre_id: string | null;
};
export type Story_genresCountAggregateOutputType = {
    id: number;
    story_id: number;
    genre_id: number;
    _all: number;
};
export type Story_genresMinAggregateInputType = {
    id?: true;
    story_id?: true;
    genre_id?: true;
};
export type Story_genresMaxAggregateInputType = {
    id?: true;
    story_id?: true;
    genre_id?: true;
};
export type Story_genresCountAggregateInputType = {
    id?: true;
    story_id?: true;
    genre_id?: true;
    _all?: true;
};
export type Story_genresAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.story_genresWhereInput;
    orderBy?: Prisma.story_genresOrderByWithRelationInput | Prisma.story_genresOrderByWithRelationInput[];
    cursor?: Prisma.story_genresWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | Story_genresCountAggregateInputType;
    _min?: Story_genresMinAggregateInputType;
    _max?: Story_genresMaxAggregateInputType;
};
export type GetStory_genresAggregateType<T extends Story_genresAggregateArgs> = {
    [P in keyof T & keyof AggregateStory_genres]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateStory_genres[P]> : Prisma.GetScalarType<T[P], AggregateStory_genres[P]>;
};
export type story_genresGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.story_genresWhereInput;
    orderBy?: Prisma.story_genresOrderByWithAggregationInput | Prisma.story_genresOrderByWithAggregationInput[];
    by: Prisma.Story_genresScalarFieldEnum[] | Prisma.Story_genresScalarFieldEnum;
    having?: Prisma.story_genresScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Story_genresCountAggregateInputType | true;
    _min?: Story_genresMinAggregateInputType;
    _max?: Story_genresMaxAggregateInputType;
};
export type Story_genresGroupByOutputType = {
    id: string;
    story_id: string;
    genre_id: string;
    _count: Story_genresCountAggregateOutputType | null;
    _min: Story_genresMinAggregateOutputType | null;
    _max: Story_genresMaxAggregateOutputType | null;
};
export type GetStory_genresGroupByPayload<T extends story_genresGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Story_genresGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Story_genresGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Story_genresGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Story_genresGroupByOutputType[P]>;
}>>;
export type story_genresWhereInput = {
    AND?: Prisma.story_genresWhereInput | Prisma.story_genresWhereInput[];
    OR?: Prisma.story_genresWhereInput[];
    NOT?: Prisma.story_genresWhereInput | Prisma.story_genresWhereInput[];
    id?: Prisma.StringFilter<"story_genres"> | string;
    story_id?: Prisma.StringFilter<"story_genres"> | string;
    genre_id?: Prisma.StringFilter<"story_genres"> | string;
    stories?: Prisma.XOR<Prisma.StoriesScalarRelationFilter, Prisma.storiesWhereInput>;
    genres?: Prisma.XOR<Prisma.GenresScalarRelationFilter, Prisma.genresWhereInput>;
};
export type story_genresOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    story_id?: Prisma.SortOrder;
    genre_id?: Prisma.SortOrder;
    stories?: Prisma.storiesOrderByWithRelationInput;
    genres?: Prisma.genresOrderByWithRelationInput;
    _relevance?: Prisma.story_genresOrderByRelevanceInput;
};
export type story_genresWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    story_id_genre_id?: Prisma.story_genresStory_idGenre_idCompoundUniqueInput;
    AND?: Prisma.story_genresWhereInput | Prisma.story_genresWhereInput[];
    OR?: Prisma.story_genresWhereInput[];
    NOT?: Prisma.story_genresWhereInput | Prisma.story_genresWhereInput[];
    story_id?: Prisma.StringFilter<"story_genres"> | string;
    genre_id?: Prisma.StringFilter<"story_genres"> | string;
    stories?: Prisma.XOR<Prisma.StoriesScalarRelationFilter, Prisma.storiesWhereInput>;
    genres?: Prisma.XOR<Prisma.GenresScalarRelationFilter, Prisma.genresWhereInput>;
}, "id" | "story_id_genre_id">;
export type story_genresOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    story_id?: Prisma.SortOrder;
    genre_id?: Prisma.SortOrder;
    _count?: Prisma.story_genresCountOrderByAggregateInput;
    _max?: Prisma.story_genresMaxOrderByAggregateInput;
    _min?: Prisma.story_genresMinOrderByAggregateInput;
};
export type story_genresScalarWhereWithAggregatesInput = {
    AND?: Prisma.story_genresScalarWhereWithAggregatesInput | Prisma.story_genresScalarWhereWithAggregatesInput[];
    OR?: Prisma.story_genresScalarWhereWithAggregatesInput[];
    NOT?: Prisma.story_genresScalarWhereWithAggregatesInput | Prisma.story_genresScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"story_genres"> | string;
    story_id?: Prisma.StringWithAggregatesFilter<"story_genres"> | string;
    genre_id?: Prisma.StringWithAggregatesFilter<"story_genres"> | string;
};
export type story_genresCreateInput = {
    id: string;
    stories: Prisma.storiesCreateNestedOneWithoutStory_genresInput;
    genres: Prisma.genresCreateNestedOneWithoutStory_genresInput;
};
export type story_genresUncheckedCreateInput = {
    id: string;
    story_id: string;
    genre_id: string;
};
export type story_genresUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    stories?: Prisma.storiesUpdateOneRequiredWithoutStory_genresNestedInput;
    genres?: Prisma.genresUpdateOneRequiredWithoutStory_genresNestedInput;
};
export type story_genresUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    story_id?: Prisma.StringFieldUpdateOperationsInput | string;
    genre_id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type story_genresCreateManyInput = {
    id: string;
    story_id: string;
    genre_id: string;
};
export type story_genresUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type story_genresUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    story_id?: Prisma.StringFieldUpdateOperationsInput | string;
    genre_id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type Story_genresListRelationFilter = {
    every?: Prisma.story_genresWhereInput;
    some?: Prisma.story_genresWhereInput;
    none?: Prisma.story_genresWhereInput;
};
export type story_genresOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type story_genresOrderByRelevanceInput = {
    fields: Prisma.story_genresOrderByRelevanceFieldEnum | Prisma.story_genresOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type story_genresStory_idGenre_idCompoundUniqueInput = {
    story_id: string;
    genre_id: string;
};
export type story_genresCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    story_id?: Prisma.SortOrder;
    genre_id?: Prisma.SortOrder;
};
export type story_genresMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    story_id?: Prisma.SortOrder;
    genre_id?: Prisma.SortOrder;
};
export type story_genresMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    story_id?: Prisma.SortOrder;
    genre_id?: Prisma.SortOrder;
};
export type story_genresCreateNestedManyWithoutGenresInput = {
    create?: Prisma.XOR<Prisma.story_genresCreateWithoutGenresInput, Prisma.story_genresUncheckedCreateWithoutGenresInput> | Prisma.story_genresCreateWithoutGenresInput[] | Prisma.story_genresUncheckedCreateWithoutGenresInput[];
    connectOrCreate?: Prisma.story_genresCreateOrConnectWithoutGenresInput | Prisma.story_genresCreateOrConnectWithoutGenresInput[];
    createMany?: Prisma.story_genresCreateManyGenresInputEnvelope;
    connect?: Prisma.story_genresWhereUniqueInput | Prisma.story_genresWhereUniqueInput[];
};
export type story_genresUncheckedCreateNestedManyWithoutGenresInput = {
    create?: Prisma.XOR<Prisma.story_genresCreateWithoutGenresInput, Prisma.story_genresUncheckedCreateWithoutGenresInput> | Prisma.story_genresCreateWithoutGenresInput[] | Prisma.story_genresUncheckedCreateWithoutGenresInput[];
    connectOrCreate?: Prisma.story_genresCreateOrConnectWithoutGenresInput | Prisma.story_genresCreateOrConnectWithoutGenresInput[];
    createMany?: Prisma.story_genresCreateManyGenresInputEnvelope;
    connect?: Prisma.story_genresWhereUniqueInput | Prisma.story_genresWhereUniqueInput[];
};
export type story_genresUpdateManyWithoutGenresNestedInput = {
    create?: Prisma.XOR<Prisma.story_genresCreateWithoutGenresInput, Prisma.story_genresUncheckedCreateWithoutGenresInput> | Prisma.story_genresCreateWithoutGenresInput[] | Prisma.story_genresUncheckedCreateWithoutGenresInput[];
    connectOrCreate?: Prisma.story_genresCreateOrConnectWithoutGenresInput | Prisma.story_genresCreateOrConnectWithoutGenresInput[];
    upsert?: Prisma.story_genresUpsertWithWhereUniqueWithoutGenresInput | Prisma.story_genresUpsertWithWhereUniqueWithoutGenresInput[];
    createMany?: Prisma.story_genresCreateManyGenresInputEnvelope;
    set?: Prisma.story_genresWhereUniqueInput | Prisma.story_genresWhereUniqueInput[];
    disconnect?: Prisma.story_genresWhereUniqueInput | Prisma.story_genresWhereUniqueInput[];
    delete?: Prisma.story_genresWhereUniqueInput | Prisma.story_genresWhereUniqueInput[];
    connect?: Prisma.story_genresWhereUniqueInput | Prisma.story_genresWhereUniqueInput[];
    update?: Prisma.story_genresUpdateWithWhereUniqueWithoutGenresInput | Prisma.story_genresUpdateWithWhereUniqueWithoutGenresInput[];
    updateMany?: Prisma.story_genresUpdateManyWithWhereWithoutGenresInput | Prisma.story_genresUpdateManyWithWhereWithoutGenresInput[];
    deleteMany?: Prisma.story_genresScalarWhereInput | Prisma.story_genresScalarWhereInput[];
};
export type story_genresUncheckedUpdateManyWithoutGenresNestedInput = {
    create?: Prisma.XOR<Prisma.story_genresCreateWithoutGenresInput, Prisma.story_genresUncheckedCreateWithoutGenresInput> | Prisma.story_genresCreateWithoutGenresInput[] | Prisma.story_genresUncheckedCreateWithoutGenresInput[];
    connectOrCreate?: Prisma.story_genresCreateOrConnectWithoutGenresInput | Prisma.story_genresCreateOrConnectWithoutGenresInput[];
    upsert?: Prisma.story_genresUpsertWithWhereUniqueWithoutGenresInput | Prisma.story_genresUpsertWithWhereUniqueWithoutGenresInput[];
    createMany?: Prisma.story_genresCreateManyGenresInputEnvelope;
    set?: Prisma.story_genresWhereUniqueInput | Prisma.story_genresWhereUniqueInput[];
    disconnect?: Prisma.story_genresWhereUniqueInput | Prisma.story_genresWhereUniqueInput[];
    delete?: Prisma.story_genresWhereUniqueInput | Prisma.story_genresWhereUniqueInput[];
    connect?: Prisma.story_genresWhereUniqueInput | Prisma.story_genresWhereUniqueInput[];
    update?: Prisma.story_genresUpdateWithWhereUniqueWithoutGenresInput | Prisma.story_genresUpdateWithWhereUniqueWithoutGenresInput[];
    updateMany?: Prisma.story_genresUpdateManyWithWhereWithoutGenresInput | Prisma.story_genresUpdateManyWithWhereWithoutGenresInput[];
    deleteMany?: Prisma.story_genresScalarWhereInput | Prisma.story_genresScalarWhereInput[];
};
export type story_genresCreateNestedManyWithoutStoriesInput = {
    create?: Prisma.XOR<Prisma.story_genresCreateWithoutStoriesInput, Prisma.story_genresUncheckedCreateWithoutStoriesInput> | Prisma.story_genresCreateWithoutStoriesInput[] | Prisma.story_genresUncheckedCreateWithoutStoriesInput[];
    connectOrCreate?: Prisma.story_genresCreateOrConnectWithoutStoriesInput | Prisma.story_genresCreateOrConnectWithoutStoriesInput[];
    createMany?: Prisma.story_genresCreateManyStoriesInputEnvelope;
    connect?: Prisma.story_genresWhereUniqueInput | Prisma.story_genresWhereUniqueInput[];
};
export type story_genresUncheckedCreateNestedManyWithoutStoriesInput = {
    create?: Prisma.XOR<Prisma.story_genresCreateWithoutStoriesInput, Prisma.story_genresUncheckedCreateWithoutStoriesInput> | Prisma.story_genresCreateWithoutStoriesInput[] | Prisma.story_genresUncheckedCreateWithoutStoriesInput[];
    connectOrCreate?: Prisma.story_genresCreateOrConnectWithoutStoriesInput | Prisma.story_genresCreateOrConnectWithoutStoriesInput[];
    createMany?: Prisma.story_genresCreateManyStoriesInputEnvelope;
    connect?: Prisma.story_genresWhereUniqueInput | Prisma.story_genresWhereUniqueInput[];
};
export type story_genresUpdateManyWithoutStoriesNestedInput = {
    create?: Prisma.XOR<Prisma.story_genresCreateWithoutStoriesInput, Prisma.story_genresUncheckedCreateWithoutStoriesInput> | Prisma.story_genresCreateWithoutStoriesInput[] | Prisma.story_genresUncheckedCreateWithoutStoriesInput[];
    connectOrCreate?: Prisma.story_genresCreateOrConnectWithoutStoriesInput | Prisma.story_genresCreateOrConnectWithoutStoriesInput[];
    upsert?: Prisma.story_genresUpsertWithWhereUniqueWithoutStoriesInput | Prisma.story_genresUpsertWithWhereUniqueWithoutStoriesInput[];
    createMany?: Prisma.story_genresCreateManyStoriesInputEnvelope;
    set?: Prisma.story_genresWhereUniqueInput | Prisma.story_genresWhereUniqueInput[];
    disconnect?: Prisma.story_genresWhereUniqueInput | Prisma.story_genresWhereUniqueInput[];
    delete?: Prisma.story_genresWhereUniqueInput | Prisma.story_genresWhereUniqueInput[];
    connect?: Prisma.story_genresWhereUniqueInput | Prisma.story_genresWhereUniqueInput[];
    update?: Prisma.story_genresUpdateWithWhereUniqueWithoutStoriesInput | Prisma.story_genresUpdateWithWhereUniqueWithoutStoriesInput[];
    updateMany?: Prisma.story_genresUpdateManyWithWhereWithoutStoriesInput | Prisma.story_genresUpdateManyWithWhereWithoutStoriesInput[];
    deleteMany?: Prisma.story_genresScalarWhereInput | Prisma.story_genresScalarWhereInput[];
};
export type story_genresUncheckedUpdateManyWithoutStoriesNestedInput = {
    create?: Prisma.XOR<Prisma.story_genresCreateWithoutStoriesInput, Prisma.story_genresUncheckedCreateWithoutStoriesInput> | Prisma.story_genresCreateWithoutStoriesInput[] | Prisma.story_genresUncheckedCreateWithoutStoriesInput[];
    connectOrCreate?: Prisma.story_genresCreateOrConnectWithoutStoriesInput | Prisma.story_genresCreateOrConnectWithoutStoriesInput[];
    upsert?: Prisma.story_genresUpsertWithWhereUniqueWithoutStoriesInput | Prisma.story_genresUpsertWithWhereUniqueWithoutStoriesInput[];
    createMany?: Prisma.story_genresCreateManyStoriesInputEnvelope;
    set?: Prisma.story_genresWhereUniqueInput | Prisma.story_genresWhereUniqueInput[];
    disconnect?: Prisma.story_genresWhereUniqueInput | Prisma.story_genresWhereUniqueInput[];
    delete?: Prisma.story_genresWhereUniqueInput | Prisma.story_genresWhereUniqueInput[];
    connect?: Prisma.story_genresWhereUniqueInput | Prisma.story_genresWhereUniqueInput[];
    update?: Prisma.story_genresUpdateWithWhereUniqueWithoutStoriesInput | Prisma.story_genresUpdateWithWhereUniqueWithoutStoriesInput[];
    updateMany?: Prisma.story_genresUpdateManyWithWhereWithoutStoriesInput | Prisma.story_genresUpdateManyWithWhereWithoutStoriesInput[];
    deleteMany?: Prisma.story_genresScalarWhereInput | Prisma.story_genresScalarWhereInput[];
};
export type story_genresCreateWithoutGenresInput = {
    id: string;
    stories: Prisma.storiesCreateNestedOneWithoutStory_genresInput;
};
export type story_genresUncheckedCreateWithoutGenresInput = {
    id: string;
    story_id: string;
};
export type story_genresCreateOrConnectWithoutGenresInput = {
    where: Prisma.story_genresWhereUniqueInput;
    create: Prisma.XOR<Prisma.story_genresCreateWithoutGenresInput, Prisma.story_genresUncheckedCreateWithoutGenresInput>;
};
export type story_genresCreateManyGenresInputEnvelope = {
    data: Prisma.story_genresCreateManyGenresInput | Prisma.story_genresCreateManyGenresInput[];
    skipDuplicates?: boolean;
};
export type story_genresUpsertWithWhereUniqueWithoutGenresInput = {
    where: Prisma.story_genresWhereUniqueInput;
    update: Prisma.XOR<Prisma.story_genresUpdateWithoutGenresInput, Prisma.story_genresUncheckedUpdateWithoutGenresInput>;
    create: Prisma.XOR<Prisma.story_genresCreateWithoutGenresInput, Prisma.story_genresUncheckedCreateWithoutGenresInput>;
};
export type story_genresUpdateWithWhereUniqueWithoutGenresInput = {
    where: Prisma.story_genresWhereUniqueInput;
    data: Prisma.XOR<Prisma.story_genresUpdateWithoutGenresInput, Prisma.story_genresUncheckedUpdateWithoutGenresInput>;
};
export type story_genresUpdateManyWithWhereWithoutGenresInput = {
    where: Prisma.story_genresScalarWhereInput;
    data: Prisma.XOR<Prisma.story_genresUpdateManyMutationInput, Prisma.story_genresUncheckedUpdateManyWithoutGenresInput>;
};
export type story_genresScalarWhereInput = {
    AND?: Prisma.story_genresScalarWhereInput | Prisma.story_genresScalarWhereInput[];
    OR?: Prisma.story_genresScalarWhereInput[];
    NOT?: Prisma.story_genresScalarWhereInput | Prisma.story_genresScalarWhereInput[];
    id?: Prisma.StringFilter<"story_genres"> | string;
    story_id?: Prisma.StringFilter<"story_genres"> | string;
    genre_id?: Prisma.StringFilter<"story_genres"> | string;
};
export type story_genresCreateWithoutStoriesInput = {
    id: string;
    genres: Prisma.genresCreateNestedOneWithoutStory_genresInput;
};
export type story_genresUncheckedCreateWithoutStoriesInput = {
    id: string;
    genre_id: string;
};
export type story_genresCreateOrConnectWithoutStoriesInput = {
    where: Prisma.story_genresWhereUniqueInput;
    create: Prisma.XOR<Prisma.story_genresCreateWithoutStoriesInput, Prisma.story_genresUncheckedCreateWithoutStoriesInput>;
};
export type story_genresCreateManyStoriesInputEnvelope = {
    data: Prisma.story_genresCreateManyStoriesInput | Prisma.story_genresCreateManyStoriesInput[];
    skipDuplicates?: boolean;
};
export type story_genresUpsertWithWhereUniqueWithoutStoriesInput = {
    where: Prisma.story_genresWhereUniqueInput;
    update: Prisma.XOR<Prisma.story_genresUpdateWithoutStoriesInput, Prisma.story_genresUncheckedUpdateWithoutStoriesInput>;
    create: Prisma.XOR<Prisma.story_genresCreateWithoutStoriesInput, Prisma.story_genresUncheckedCreateWithoutStoriesInput>;
};
export type story_genresUpdateWithWhereUniqueWithoutStoriesInput = {
    where: Prisma.story_genresWhereUniqueInput;
    data: Prisma.XOR<Prisma.story_genresUpdateWithoutStoriesInput, Prisma.story_genresUncheckedUpdateWithoutStoriesInput>;
};
export type story_genresUpdateManyWithWhereWithoutStoriesInput = {
    where: Prisma.story_genresScalarWhereInput;
    data: Prisma.XOR<Prisma.story_genresUpdateManyMutationInput, Prisma.story_genresUncheckedUpdateManyWithoutStoriesInput>;
};
export type story_genresCreateManyGenresInput = {
    id: string;
    story_id: string;
};
export type story_genresUpdateWithoutGenresInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    stories?: Prisma.storiesUpdateOneRequiredWithoutStory_genresNestedInput;
};
export type story_genresUncheckedUpdateWithoutGenresInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    story_id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type story_genresUncheckedUpdateManyWithoutGenresInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    story_id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type story_genresCreateManyStoriesInput = {
    id: string;
    genre_id: string;
};
export type story_genresUpdateWithoutStoriesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    genres?: Prisma.genresUpdateOneRequiredWithoutStory_genresNestedInput;
};
export type story_genresUncheckedUpdateWithoutStoriesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    genre_id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type story_genresUncheckedUpdateManyWithoutStoriesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    genre_id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type story_genresSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    story_id?: boolean;
    genre_id?: boolean;
    stories?: boolean | Prisma.storiesDefaultArgs<ExtArgs>;
    genres?: boolean | Prisma.genresDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["story_genres"]>;
export type story_genresSelectScalar = {
    id?: boolean;
    story_id?: boolean;
    genre_id?: boolean;
};
export type story_genresOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "story_id" | "genre_id", ExtArgs["result"]["story_genres"]>;
export type story_genresInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    stories?: boolean | Prisma.storiesDefaultArgs<ExtArgs>;
    genres?: boolean | Prisma.genresDefaultArgs<ExtArgs>;
};
export type $story_genresPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "story_genres";
    objects: {
        stories: Prisma.$storiesPayload<ExtArgs>;
        genres: Prisma.$genresPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        story_id: string;
        genre_id: string;
    }, ExtArgs["result"]["story_genres"]>;
    composites: {};
};
export type story_genresGetPayload<S extends boolean | null | undefined | story_genresDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$story_genresPayload, S>;
export type story_genresCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<story_genresFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Story_genresCountAggregateInputType | true;
};
export interface story_genresDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['story_genres'];
        meta: {
            name: 'story_genres';
        };
    };
    findUnique<T extends story_genresFindUniqueArgs>(args: Prisma.SelectSubset<T, story_genresFindUniqueArgs<ExtArgs>>): Prisma.Prisma__story_genresClient<runtime.Types.Result.GetResult<Prisma.$story_genresPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends story_genresFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, story_genresFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__story_genresClient<runtime.Types.Result.GetResult<Prisma.$story_genresPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends story_genresFindFirstArgs>(args?: Prisma.SelectSubset<T, story_genresFindFirstArgs<ExtArgs>>): Prisma.Prisma__story_genresClient<runtime.Types.Result.GetResult<Prisma.$story_genresPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends story_genresFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, story_genresFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__story_genresClient<runtime.Types.Result.GetResult<Prisma.$story_genresPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends story_genresFindManyArgs>(args?: Prisma.SelectSubset<T, story_genresFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$story_genresPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends story_genresCreateArgs>(args: Prisma.SelectSubset<T, story_genresCreateArgs<ExtArgs>>): Prisma.Prisma__story_genresClient<runtime.Types.Result.GetResult<Prisma.$story_genresPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends story_genresCreateManyArgs>(args?: Prisma.SelectSubset<T, story_genresCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    delete<T extends story_genresDeleteArgs>(args: Prisma.SelectSubset<T, story_genresDeleteArgs<ExtArgs>>): Prisma.Prisma__story_genresClient<runtime.Types.Result.GetResult<Prisma.$story_genresPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends story_genresUpdateArgs>(args: Prisma.SelectSubset<T, story_genresUpdateArgs<ExtArgs>>): Prisma.Prisma__story_genresClient<runtime.Types.Result.GetResult<Prisma.$story_genresPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends story_genresDeleteManyArgs>(args?: Prisma.SelectSubset<T, story_genresDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends story_genresUpdateManyArgs>(args: Prisma.SelectSubset<T, story_genresUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    upsert<T extends story_genresUpsertArgs>(args: Prisma.SelectSubset<T, story_genresUpsertArgs<ExtArgs>>): Prisma.Prisma__story_genresClient<runtime.Types.Result.GetResult<Prisma.$story_genresPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends story_genresCountArgs>(args?: Prisma.Subset<T, story_genresCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Story_genresCountAggregateOutputType> : number>;
    aggregate<T extends Story_genresAggregateArgs>(args: Prisma.Subset<T, Story_genresAggregateArgs>): Prisma.PrismaPromise<GetStory_genresAggregateType<T>>;
    groupBy<T extends story_genresGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: story_genresGroupByArgs['orderBy'];
    } : {
        orderBy?: story_genresGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, story_genresGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStory_genresGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: story_genresFieldRefs;
}
export interface Prisma__story_genresClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    stories<T extends Prisma.storiesDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.storiesDefaultArgs<ExtArgs>>): Prisma.Prisma__storiesClient<runtime.Types.Result.GetResult<Prisma.$storiesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    genres<T extends Prisma.genresDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.genresDefaultArgs<ExtArgs>>): Prisma.Prisma__genresClient<runtime.Types.Result.GetResult<Prisma.$genresPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface story_genresFieldRefs {
    readonly id: Prisma.FieldRef<"story_genres", 'String'>;
    readonly story_id: Prisma.FieldRef<"story_genres", 'String'>;
    readonly genre_id: Prisma.FieldRef<"story_genres", 'String'>;
}
export type story_genresFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.story_genresSelect<ExtArgs> | null;
    omit?: Prisma.story_genresOmit<ExtArgs> | null;
    include?: Prisma.story_genresInclude<ExtArgs> | null;
    where: Prisma.story_genresWhereUniqueInput;
};
export type story_genresFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.story_genresSelect<ExtArgs> | null;
    omit?: Prisma.story_genresOmit<ExtArgs> | null;
    include?: Prisma.story_genresInclude<ExtArgs> | null;
    where: Prisma.story_genresWhereUniqueInput;
};
export type story_genresFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.story_genresSelect<ExtArgs> | null;
    omit?: Prisma.story_genresOmit<ExtArgs> | null;
    include?: Prisma.story_genresInclude<ExtArgs> | null;
    where?: Prisma.story_genresWhereInput;
    orderBy?: Prisma.story_genresOrderByWithRelationInput | Prisma.story_genresOrderByWithRelationInput[];
    cursor?: Prisma.story_genresWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Story_genresScalarFieldEnum | Prisma.Story_genresScalarFieldEnum[];
};
export type story_genresFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.story_genresSelect<ExtArgs> | null;
    omit?: Prisma.story_genresOmit<ExtArgs> | null;
    include?: Prisma.story_genresInclude<ExtArgs> | null;
    where?: Prisma.story_genresWhereInput;
    orderBy?: Prisma.story_genresOrderByWithRelationInput | Prisma.story_genresOrderByWithRelationInput[];
    cursor?: Prisma.story_genresWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Story_genresScalarFieldEnum | Prisma.Story_genresScalarFieldEnum[];
};
export type story_genresFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.story_genresSelect<ExtArgs> | null;
    omit?: Prisma.story_genresOmit<ExtArgs> | null;
    include?: Prisma.story_genresInclude<ExtArgs> | null;
    where?: Prisma.story_genresWhereInput;
    orderBy?: Prisma.story_genresOrderByWithRelationInput | Prisma.story_genresOrderByWithRelationInput[];
    cursor?: Prisma.story_genresWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Story_genresScalarFieldEnum | Prisma.Story_genresScalarFieldEnum[];
};
export type story_genresCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.story_genresSelect<ExtArgs> | null;
    omit?: Prisma.story_genresOmit<ExtArgs> | null;
    include?: Prisma.story_genresInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.story_genresCreateInput, Prisma.story_genresUncheckedCreateInput>;
};
export type story_genresCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.story_genresCreateManyInput | Prisma.story_genresCreateManyInput[];
    skipDuplicates?: boolean;
};
export type story_genresUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.story_genresSelect<ExtArgs> | null;
    omit?: Prisma.story_genresOmit<ExtArgs> | null;
    include?: Prisma.story_genresInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.story_genresUpdateInput, Prisma.story_genresUncheckedUpdateInput>;
    where: Prisma.story_genresWhereUniqueInput;
};
export type story_genresUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.story_genresUpdateManyMutationInput, Prisma.story_genresUncheckedUpdateManyInput>;
    where?: Prisma.story_genresWhereInput;
    limit?: number;
};
export type story_genresUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.story_genresSelect<ExtArgs> | null;
    omit?: Prisma.story_genresOmit<ExtArgs> | null;
    include?: Prisma.story_genresInclude<ExtArgs> | null;
    where: Prisma.story_genresWhereUniqueInput;
    create: Prisma.XOR<Prisma.story_genresCreateInput, Prisma.story_genresUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.story_genresUpdateInput, Prisma.story_genresUncheckedUpdateInput>;
};
export type story_genresDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.story_genresSelect<ExtArgs> | null;
    omit?: Prisma.story_genresOmit<ExtArgs> | null;
    include?: Prisma.story_genresInclude<ExtArgs> | null;
    where: Prisma.story_genresWhereUniqueInput;
};
export type story_genresDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.story_genresWhereInput;
    limit?: number;
};
export type story_genresDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.story_genresSelect<ExtArgs> | null;
    omit?: Prisma.story_genresOmit<ExtArgs> | null;
    include?: Prisma.story_genresInclude<ExtArgs> | null;
};
