import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type genresModel = runtime.Types.Result.DefaultSelection<Prisma.$genresPayload>;
export type AggregateGenres = {
    _count: GenresCountAggregateOutputType | null;
    _min: GenresMinAggregateOutputType | null;
    _max: GenresMaxAggregateOutputType | null;
};
export type GenresMinAggregateOutputType = {
    id: string | null;
    name: string | null;
    slug: string | null;
};
export type GenresMaxAggregateOutputType = {
    id: string | null;
    name: string | null;
    slug: string | null;
};
export type GenresCountAggregateOutputType = {
    id: number;
    name: number;
    slug: number;
    _all: number;
};
export type GenresMinAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
};
export type GenresMaxAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
};
export type GenresCountAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
    _all?: true;
};
export type GenresAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.genresWhereInput;
    orderBy?: Prisma.genresOrderByWithRelationInput | Prisma.genresOrderByWithRelationInput[];
    cursor?: Prisma.genresWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | GenresCountAggregateInputType;
    _min?: GenresMinAggregateInputType;
    _max?: GenresMaxAggregateInputType;
};
export type GetGenresAggregateType<T extends GenresAggregateArgs> = {
    [P in keyof T & keyof AggregateGenres]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateGenres[P]> : Prisma.GetScalarType<T[P], AggregateGenres[P]>;
};
export type genresGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.genresWhereInput;
    orderBy?: Prisma.genresOrderByWithAggregationInput | Prisma.genresOrderByWithAggregationInput[];
    by: Prisma.GenresScalarFieldEnum[] | Prisma.GenresScalarFieldEnum;
    having?: Prisma.genresScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: GenresCountAggregateInputType | true;
    _min?: GenresMinAggregateInputType;
    _max?: GenresMaxAggregateInputType;
};
export type GenresGroupByOutputType = {
    id: string;
    name: string;
    slug: string;
    _count: GenresCountAggregateOutputType | null;
    _min: GenresMinAggregateOutputType | null;
    _max: GenresMaxAggregateOutputType | null;
};
export type GetGenresGroupByPayload<T extends genresGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<GenresGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof GenresGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], GenresGroupByOutputType[P]> : Prisma.GetScalarType<T[P], GenresGroupByOutputType[P]>;
}>>;
export type genresWhereInput = {
    AND?: Prisma.genresWhereInput | Prisma.genresWhereInput[];
    OR?: Prisma.genresWhereInput[];
    NOT?: Prisma.genresWhereInput | Prisma.genresWhereInput[];
    id?: Prisma.StringFilter<"genres"> | string;
    name?: Prisma.StringFilter<"genres"> | string;
    slug?: Prisma.StringFilter<"genres"> | string;
    story_genres?: Prisma.Story_genresListRelationFilter;
};
export type genresOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    story_genres?: Prisma.story_genresOrderByRelationAggregateInput;
    _relevance?: Prisma.genresOrderByRelevanceInput;
};
export type genresWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.genresWhereInput | Prisma.genresWhereInput[];
    OR?: Prisma.genresWhereInput[];
    NOT?: Prisma.genresWhereInput | Prisma.genresWhereInput[];
    name?: Prisma.StringFilter<"genres"> | string;
    slug?: Prisma.StringFilter<"genres"> | string;
    story_genres?: Prisma.Story_genresListRelationFilter;
}, "id">;
export type genresOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    _count?: Prisma.genresCountOrderByAggregateInput;
    _max?: Prisma.genresMaxOrderByAggregateInput;
    _min?: Prisma.genresMinOrderByAggregateInput;
};
export type genresScalarWhereWithAggregatesInput = {
    AND?: Prisma.genresScalarWhereWithAggregatesInput | Prisma.genresScalarWhereWithAggregatesInput[];
    OR?: Prisma.genresScalarWhereWithAggregatesInput[];
    NOT?: Prisma.genresScalarWhereWithAggregatesInput | Prisma.genresScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"genres"> | string;
    name?: Prisma.StringWithAggregatesFilter<"genres"> | string;
    slug?: Prisma.StringWithAggregatesFilter<"genres"> | string;
};
export type genresCreateInput = {
    id: string;
    name: string;
    slug: string;
    story_genres?: Prisma.story_genresCreateNestedManyWithoutGenresInput;
};
export type genresUncheckedCreateInput = {
    id: string;
    name: string;
    slug: string;
    story_genres?: Prisma.story_genresUncheckedCreateNestedManyWithoutGenresInput;
};
export type genresUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    story_genres?: Prisma.story_genresUpdateManyWithoutGenresNestedInput;
};
export type genresUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    story_genres?: Prisma.story_genresUncheckedUpdateManyWithoutGenresNestedInput;
};
export type genresCreateManyInput = {
    id: string;
    name: string;
    slug: string;
};
export type genresUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type genresUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type genresOrderByRelevanceInput = {
    fields: Prisma.genresOrderByRelevanceFieldEnum | Prisma.genresOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type genresCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
};
export type genresMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
};
export type genresMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
};
export type GenresScalarRelationFilter = {
    is?: Prisma.genresWhereInput;
    isNot?: Prisma.genresWhereInput;
};
export type genresCreateNestedOneWithoutStory_genresInput = {
    create?: Prisma.XOR<Prisma.genresCreateWithoutStory_genresInput, Prisma.genresUncheckedCreateWithoutStory_genresInput>;
    connectOrCreate?: Prisma.genresCreateOrConnectWithoutStory_genresInput;
    connect?: Prisma.genresWhereUniqueInput;
};
export type genresUpdateOneRequiredWithoutStory_genresNestedInput = {
    create?: Prisma.XOR<Prisma.genresCreateWithoutStory_genresInput, Prisma.genresUncheckedCreateWithoutStory_genresInput>;
    connectOrCreate?: Prisma.genresCreateOrConnectWithoutStory_genresInput;
    upsert?: Prisma.genresUpsertWithoutStory_genresInput;
    connect?: Prisma.genresWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.genresUpdateToOneWithWhereWithoutStory_genresInput, Prisma.genresUpdateWithoutStory_genresInput>, Prisma.genresUncheckedUpdateWithoutStory_genresInput>;
};
export type genresCreateWithoutStory_genresInput = {
    id: string;
    name: string;
    slug: string;
};
export type genresUncheckedCreateWithoutStory_genresInput = {
    id: string;
    name: string;
    slug: string;
};
export type genresCreateOrConnectWithoutStory_genresInput = {
    where: Prisma.genresWhereUniqueInput;
    create: Prisma.XOR<Prisma.genresCreateWithoutStory_genresInput, Prisma.genresUncheckedCreateWithoutStory_genresInput>;
};
export type genresUpsertWithoutStory_genresInput = {
    update: Prisma.XOR<Prisma.genresUpdateWithoutStory_genresInput, Prisma.genresUncheckedUpdateWithoutStory_genresInput>;
    create: Prisma.XOR<Prisma.genresCreateWithoutStory_genresInput, Prisma.genresUncheckedCreateWithoutStory_genresInput>;
    where?: Prisma.genresWhereInput;
};
export type genresUpdateToOneWithWhereWithoutStory_genresInput = {
    where?: Prisma.genresWhereInput;
    data: Prisma.XOR<Prisma.genresUpdateWithoutStory_genresInput, Prisma.genresUncheckedUpdateWithoutStory_genresInput>;
};
export type genresUpdateWithoutStory_genresInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type genresUncheckedUpdateWithoutStory_genresInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type GenresCountOutputType = {
    story_genres: number;
};
export type GenresCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    story_genres?: boolean | GenresCountOutputTypeCountStory_genresArgs;
};
export type GenresCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GenresCountOutputTypeSelect<ExtArgs> | null;
};
export type GenresCountOutputTypeCountStory_genresArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.story_genresWhereInput;
};
export type genresSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    slug?: boolean;
    story_genres?: boolean | Prisma.genres$story_genresArgs<ExtArgs>;
    _count?: boolean | Prisma.GenresCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["genres"]>;
export type genresSelectScalar = {
    id?: boolean;
    name?: boolean;
    slug?: boolean;
};
export type genresOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "slug", ExtArgs["result"]["genres"]>;
export type genresInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    story_genres?: boolean | Prisma.genres$story_genresArgs<ExtArgs>;
    _count?: boolean | Prisma.GenresCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $genresPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "genres";
    objects: {
        story_genres: Prisma.$story_genresPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        name: string;
        slug: string;
    }, ExtArgs["result"]["genres"]>;
    composites: {};
};
export type genresGetPayload<S extends boolean | null | undefined | genresDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$genresPayload, S>;
export type genresCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<genresFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: GenresCountAggregateInputType | true;
};
export interface genresDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['genres'];
        meta: {
            name: 'genres';
        };
    };
    findUnique<T extends genresFindUniqueArgs>(args: Prisma.SelectSubset<T, genresFindUniqueArgs<ExtArgs>>): Prisma.Prisma__genresClient<runtime.Types.Result.GetResult<Prisma.$genresPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends genresFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, genresFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__genresClient<runtime.Types.Result.GetResult<Prisma.$genresPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends genresFindFirstArgs>(args?: Prisma.SelectSubset<T, genresFindFirstArgs<ExtArgs>>): Prisma.Prisma__genresClient<runtime.Types.Result.GetResult<Prisma.$genresPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends genresFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, genresFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__genresClient<runtime.Types.Result.GetResult<Prisma.$genresPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends genresFindManyArgs>(args?: Prisma.SelectSubset<T, genresFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$genresPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends genresCreateArgs>(args: Prisma.SelectSubset<T, genresCreateArgs<ExtArgs>>): Prisma.Prisma__genresClient<runtime.Types.Result.GetResult<Prisma.$genresPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends genresCreateManyArgs>(args?: Prisma.SelectSubset<T, genresCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    delete<T extends genresDeleteArgs>(args: Prisma.SelectSubset<T, genresDeleteArgs<ExtArgs>>): Prisma.Prisma__genresClient<runtime.Types.Result.GetResult<Prisma.$genresPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends genresUpdateArgs>(args: Prisma.SelectSubset<T, genresUpdateArgs<ExtArgs>>): Prisma.Prisma__genresClient<runtime.Types.Result.GetResult<Prisma.$genresPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends genresDeleteManyArgs>(args?: Prisma.SelectSubset<T, genresDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends genresUpdateManyArgs>(args: Prisma.SelectSubset<T, genresUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    upsert<T extends genresUpsertArgs>(args: Prisma.SelectSubset<T, genresUpsertArgs<ExtArgs>>): Prisma.Prisma__genresClient<runtime.Types.Result.GetResult<Prisma.$genresPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends genresCountArgs>(args?: Prisma.Subset<T, genresCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], GenresCountAggregateOutputType> : number>;
    aggregate<T extends GenresAggregateArgs>(args: Prisma.Subset<T, GenresAggregateArgs>): Prisma.PrismaPromise<GetGenresAggregateType<T>>;
    groupBy<T extends genresGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: genresGroupByArgs['orderBy'];
    } : {
        orderBy?: genresGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, genresGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGenresGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: genresFieldRefs;
}
export interface Prisma__genresClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    story_genres<T extends Prisma.genres$story_genresArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.genres$story_genresArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$story_genresPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface genresFieldRefs {
    readonly id: Prisma.FieldRef<"genres", 'String'>;
    readonly name: Prisma.FieldRef<"genres", 'String'>;
    readonly slug: Prisma.FieldRef<"genres", 'String'>;
}
export type genresFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.genresSelect<ExtArgs> | null;
    omit?: Prisma.genresOmit<ExtArgs> | null;
    include?: Prisma.genresInclude<ExtArgs> | null;
    where: Prisma.genresWhereUniqueInput;
};
export type genresFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.genresSelect<ExtArgs> | null;
    omit?: Prisma.genresOmit<ExtArgs> | null;
    include?: Prisma.genresInclude<ExtArgs> | null;
    where: Prisma.genresWhereUniqueInput;
};
export type genresFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.genresSelect<ExtArgs> | null;
    omit?: Prisma.genresOmit<ExtArgs> | null;
    include?: Prisma.genresInclude<ExtArgs> | null;
    where?: Prisma.genresWhereInput;
    orderBy?: Prisma.genresOrderByWithRelationInput | Prisma.genresOrderByWithRelationInput[];
    cursor?: Prisma.genresWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.GenresScalarFieldEnum | Prisma.GenresScalarFieldEnum[];
};
export type genresFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.genresSelect<ExtArgs> | null;
    omit?: Prisma.genresOmit<ExtArgs> | null;
    include?: Prisma.genresInclude<ExtArgs> | null;
    where?: Prisma.genresWhereInput;
    orderBy?: Prisma.genresOrderByWithRelationInput | Prisma.genresOrderByWithRelationInput[];
    cursor?: Prisma.genresWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.GenresScalarFieldEnum | Prisma.GenresScalarFieldEnum[];
};
export type genresFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.genresSelect<ExtArgs> | null;
    omit?: Prisma.genresOmit<ExtArgs> | null;
    include?: Prisma.genresInclude<ExtArgs> | null;
    where?: Prisma.genresWhereInput;
    orderBy?: Prisma.genresOrderByWithRelationInput | Prisma.genresOrderByWithRelationInput[];
    cursor?: Prisma.genresWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.GenresScalarFieldEnum | Prisma.GenresScalarFieldEnum[];
};
export type genresCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.genresSelect<ExtArgs> | null;
    omit?: Prisma.genresOmit<ExtArgs> | null;
    include?: Prisma.genresInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.genresCreateInput, Prisma.genresUncheckedCreateInput>;
};
export type genresCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.genresCreateManyInput | Prisma.genresCreateManyInput[];
    skipDuplicates?: boolean;
};
export type genresUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.genresSelect<ExtArgs> | null;
    omit?: Prisma.genresOmit<ExtArgs> | null;
    include?: Prisma.genresInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.genresUpdateInput, Prisma.genresUncheckedUpdateInput>;
    where: Prisma.genresWhereUniqueInput;
};
export type genresUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.genresUpdateManyMutationInput, Prisma.genresUncheckedUpdateManyInput>;
    where?: Prisma.genresWhereInput;
    limit?: number;
};
export type genresUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.genresSelect<ExtArgs> | null;
    omit?: Prisma.genresOmit<ExtArgs> | null;
    include?: Prisma.genresInclude<ExtArgs> | null;
    where: Prisma.genresWhereUniqueInput;
    create: Prisma.XOR<Prisma.genresCreateInput, Prisma.genresUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.genresUpdateInput, Prisma.genresUncheckedUpdateInput>;
};
export type genresDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.genresSelect<ExtArgs> | null;
    omit?: Prisma.genresOmit<ExtArgs> | null;
    include?: Prisma.genresInclude<ExtArgs> | null;
    where: Prisma.genresWhereUniqueInput;
};
export type genresDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.genresWhereInput;
    limit?: number;
};
export type genres$story_genresArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type genresDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.genresSelect<ExtArgs> | null;
    omit?: Prisma.genresOmit<ExtArgs> | null;
    include?: Prisma.genresInclude<ExtArgs> | null;
};
