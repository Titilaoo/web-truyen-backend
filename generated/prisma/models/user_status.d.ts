import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type user_statusModel = runtime.Types.Result.DefaultSelection<Prisma.$user_statusPayload>;
export type AggregateUser_status = {
    _count: User_statusCountAggregateOutputType | null;
    _min: User_statusMinAggregateOutputType | null;
    _max: User_statusMaxAggregateOutputType | null;
};
export type User_statusMinAggregateOutputType = {
    id: string | null;
    name: $Enums.user_status_name | null;
};
export type User_statusMaxAggregateOutputType = {
    id: string | null;
    name: $Enums.user_status_name | null;
};
export type User_statusCountAggregateOutputType = {
    id: number;
    name: number;
    _all: number;
};
export type User_statusMinAggregateInputType = {
    id?: true;
    name?: true;
};
export type User_statusMaxAggregateInputType = {
    id?: true;
    name?: true;
};
export type User_statusCountAggregateInputType = {
    id?: true;
    name?: true;
    _all?: true;
};
export type User_statusAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.user_statusWhereInput;
    orderBy?: Prisma.user_statusOrderByWithRelationInput | Prisma.user_statusOrderByWithRelationInput[];
    cursor?: Prisma.user_statusWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | User_statusCountAggregateInputType;
    _min?: User_statusMinAggregateInputType;
    _max?: User_statusMaxAggregateInputType;
};
export type GetUser_statusAggregateType<T extends User_statusAggregateArgs> = {
    [P in keyof T & keyof AggregateUser_status]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateUser_status[P]> : Prisma.GetScalarType<T[P], AggregateUser_status[P]>;
};
export type user_statusGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.user_statusWhereInput;
    orderBy?: Prisma.user_statusOrderByWithAggregationInput | Prisma.user_statusOrderByWithAggregationInput[];
    by: Prisma.User_statusScalarFieldEnum[] | Prisma.User_statusScalarFieldEnum;
    having?: Prisma.user_statusScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: User_statusCountAggregateInputType | true;
    _min?: User_statusMinAggregateInputType;
    _max?: User_statusMaxAggregateInputType;
};
export type User_statusGroupByOutputType = {
    id: string;
    name: $Enums.user_status_name;
    _count: User_statusCountAggregateOutputType | null;
    _min: User_statusMinAggregateOutputType | null;
    _max: User_statusMaxAggregateOutputType | null;
};
export type GetUser_statusGroupByPayload<T extends user_statusGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<User_statusGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof User_statusGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], User_statusGroupByOutputType[P]> : Prisma.GetScalarType<T[P], User_statusGroupByOutputType[P]>;
}>>;
export type user_statusWhereInput = {
    AND?: Prisma.user_statusWhereInput | Prisma.user_statusWhereInput[];
    OR?: Prisma.user_statusWhereInput[];
    NOT?: Prisma.user_statusWhereInput | Prisma.user_statusWhereInput[];
    id?: Prisma.StringFilter<"user_status"> | string;
    name?: Prisma.Enumuser_status_nameFilter<"user_status"> | $Enums.user_status_name;
    users?: Prisma.UsersListRelationFilter;
};
export type user_statusOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    users?: Prisma.usersOrderByRelationAggregateInput;
    _relevance?: Prisma.user_statusOrderByRelevanceInput;
};
export type user_statusWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    name?: $Enums.user_status_name;
    AND?: Prisma.user_statusWhereInput | Prisma.user_statusWhereInput[];
    OR?: Prisma.user_statusWhereInput[];
    NOT?: Prisma.user_statusWhereInput | Prisma.user_statusWhereInput[];
    users?: Prisma.UsersListRelationFilter;
}, "id" | "name">;
export type user_statusOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    _count?: Prisma.user_statusCountOrderByAggregateInput;
    _max?: Prisma.user_statusMaxOrderByAggregateInput;
    _min?: Prisma.user_statusMinOrderByAggregateInput;
};
export type user_statusScalarWhereWithAggregatesInput = {
    AND?: Prisma.user_statusScalarWhereWithAggregatesInput | Prisma.user_statusScalarWhereWithAggregatesInput[];
    OR?: Prisma.user_statusScalarWhereWithAggregatesInput[];
    NOT?: Prisma.user_statusScalarWhereWithAggregatesInput | Prisma.user_statusScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"user_status"> | string;
    name?: Prisma.Enumuser_status_nameWithAggregatesFilter<"user_status"> | $Enums.user_status_name;
};
export type user_statusCreateInput = {
    id: string;
    name: $Enums.user_status_name;
    users?: Prisma.usersCreateNestedManyWithoutStatusesInput;
};
export type user_statusUncheckedCreateInput = {
    id: string;
    name: $Enums.user_status_name;
    users?: Prisma.usersUncheckedCreateNestedManyWithoutStatusesInput;
};
export type user_statusUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.Enumuser_status_nameFieldUpdateOperationsInput | $Enums.user_status_name;
    users?: Prisma.usersUpdateManyWithoutStatusesNestedInput;
};
export type user_statusUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.Enumuser_status_nameFieldUpdateOperationsInput | $Enums.user_status_name;
    users?: Prisma.usersUncheckedUpdateManyWithoutStatusesNestedInput;
};
export type user_statusCreateManyInput = {
    id: string;
    name: $Enums.user_status_name;
};
export type user_statusUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.Enumuser_status_nameFieldUpdateOperationsInput | $Enums.user_status_name;
};
export type user_statusUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.Enumuser_status_nameFieldUpdateOperationsInput | $Enums.user_status_name;
};
export type User_statusScalarRelationFilter = {
    is?: Prisma.user_statusWhereInput;
    isNot?: Prisma.user_statusWhereInput;
};
export type user_statusOrderByRelevanceInput = {
    fields: Prisma.user_statusOrderByRelevanceFieldEnum | Prisma.user_statusOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type user_statusCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
};
export type user_statusMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
};
export type user_statusMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
};
export type user_statusCreateNestedOneWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.user_statusCreateWithoutUsersInput, Prisma.user_statusUncheckedCreateWithoutUsersInput>;
    connectOrCreate?: Prisma.user_statusCreateOrConnectWithoutUsersInput;
    connect?: Prisma.user_statusWhereUniqueInput;
};
export type user_statusUpdateOneRequiredWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.user_statusCreateWithoutUsersInput, Prisma.user_statusUncheckedCreateWithoutUsersInput>;
    connectOrCreate?: Prisma.user_statusCreateOrConnectWithoutUsersInput;
    upsert?: Prisma.user_statusUpsertWithoutUsersInput;
    connect?: Prisma.user_statusWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.user_statusUpdateToOneWithWhereWithoutUsersInput, Prisma.user_statusUpdateWithoutUsersInput>, Prisma.user_statusUncheckedUpdateWithoutUsersInput>;
};
export type Enumuser_status_nameFieldUpdateOperationsInput = {
    set?: $Enums.user_status_name;
};
export type user_statusCreateWithoutUsersInput = {
    id: string;
    name: $Enums.user_status_name;
};
export type user_statusUncheckedCreateWithoutUsersInput = {
    id: string;
    name: $Enums.user_status_name;
};
export type user_statusCreateOrConnectWithoutUsersInput = {
    where: Prisma.user_statusWhereUniqueInput;
    create: Prisma.XOR<Prisma.user_statusCreateWithoutUsersInput, Prisma.user_statusUncheckedCreateWithoutUsersInput>;
};
export type user_statusUpsertWithoutUsersInput = {
    update: Prisma.XOR<Prisma.user_statusUpdateWithoutUsersInput, Prisma.user_statusUncheckedUpdateWithoutUsersInput>;
    create: Prisma.XOR<Prisma.user_statusCreateWithoutUsersInput, Prisma.user_statusUncheckedCreateWithoutUsersInput>;
    where?: Prisma.user_statusWhereInput;
};
export type user_statusUpdateToOneWithWhereWithoutUsersInput = {
    where?: Prisma.user_statusWhereInput;
    data: Prisma.XOR<Prisma.user_statusUpdateWithoutUsersInput, Prisma.user_statusUncheckedUpdateWithoutUsersInput>;
};
export type user_statusUpdateWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.Enumuser_status_nameFieldUpdateOperationsInput | $Enums.user_status_name;
};
export type user_statusUncheckedUpdateWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.Enumuser_status_nameFieldUpdateOperationsInput | $Enums.user_status_name;
};
export type User_statusCountOutputType = {
    users: number;
};
export type User_statusCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | User_statusCountOutputTypeCountUsersArgs;
};
export type User_statusCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.User_statusCountOutputTypeSelect<ExtArgs> | null;
};
export type User_statusCountOutputTypeCountUsersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.usersWhereInput;
};
export type user_statusSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    users?: boolean | Prisma.user_status$usersArgs<ExtArgs>;
    _count?: boolean | Prisma.User_statusCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["user_status"]>;
export type user_statusSelectScalar = {
    id?: boolean;
    name?: boolean;
};
export type user_statusOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name", ExtArgs["result"]["user_status"]>;
export type user_statusInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | Prisma.user_status$usersArgs<ExtArgs>;
    _count?: boolean | Prisma.User_statusCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $user_statusPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "user_status";
    objects: {
        users: Prisma.$usersPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        name: $Enums.user_status_name;
    }, ExtArgs["result"]["user_status"]>;
    composites: {};
};
export type user_statusGetPayload<S extends boolean | null | undefined | user_statusDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$user_statusPayload, S>;
export type user_statusCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<user_statusFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: User_statusCountAggregateInputType | true;
};
export interface user_statusDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['user_status'];
        meta: {
            name: 'user_status';
        };
    };
    findUnique<T extends user_statusFindUniqueArgs>(args: Prisma.SelectSubset<T, user_statusFindUniqueArgs<ExtArgs>>): Prisma.Prisma__user_statusClient<runtime.Types.Result.GetResult<Prisma.$user_statusPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends user_statusFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, user_statusFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__user_statusClient<runtime.Types.Result.GetResult<Prisma.$user_statusPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends user_statusFindFirstArgs>(args?: Prisma.SelectSubset<T, user_statusFindFirstArgs<ExtArgs>>): Prisma.Prisma__user_statusClient<runtime.Types.Result.GetResult<Prisma.$user_statusPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends user_statusFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, user_statusFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__user_statusClient<runtime.Types.Result.GetResult<Prisma.$user_statusPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends user_statusFindManyArgs>(args?: Prisma.SelectSubset<T, user_statusFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$user_statusPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends user_statusCreateArgs>(args: Prisma.SelectSubset<T, user_statusCreateArgs<ExtArgs>>): Prisma.Prisma__user_statusClient<runtime.Types.Result.GetResult<Prisma.$user_statusPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends user_statusCreateManyArgs>(args?: Prisma.SelectSubset<T, user_statusCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    delete<T extends user_statusDeleteArgs>(args: Prisma.SelectSubset<T, user_statusDeleteArgs<ExtArgs>>): Prisma.Prisma__user_statusClient<runtime.Types.Result.GetResult<Prisma.$user_statusPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends user_statusUpdateArgs>(args: Prisma.SelectSubset<T, user_statusUpdateArgs<ExtArgs>>): Prisma.Prisma__user_statusClient<runtime.Types.Result.GetResult<Prisma.$user_statusPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends user_statusDeleteManyArgs>(args?: Prisma.SelectSubset<T, user_statusDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends user_statusUpdateManyArgs>(args: Prisma.SelectSubset<T, user_statusUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    upsert<T extends user_statusUpsertArgs>(args: Prisma.SelectSubset<T, user_statusUpsertArgs<ExtArgs>>): Prisma.Prisma__user_statusClient<runtime.Types.Result.GetResult<Prisma.$user_statusPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends user_statusCountArgs>(args?: Prisma.Subset<T, user_statusCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], User_statusCountAggregateOutputType> : number>;
    aggregate<T extends User_statusAggregateArgs>(args: Prisma.Subset<T, User_statusAggregateArgs>): Prisma.PrismaPromise<GetUser_statusAggregateType<T>>;
    groupBy<T extends user_statusGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: user_statusGroupByArgs['orderBy'];
    } : {
        orderBy?: user_statusGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, user_statusGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUser_statusGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: user_statusFieldRefs;
}
export interface Prisma__user_statusClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    users<T extends Prisma.user_status$usersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.user_status$usersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface user_statusFieldRefs {
    readonly id: Prisma.FieldRef<"user_status", 'String'>;
    readonly name: Prisma.FieldRef<"user_status", 'user_status_name'>;
}
export type user_statusFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_statusSelect<ExtArgs> | null;
    omit?: Prisma.user_statusOmit<ExtArgs> | null;
    include?: Prisma.user_statusInclude<ExtArgs> | null;
    where: Prisma.user_statusWhereUniqueInput;
};
export type user_statusFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_statusSelect<ExtArgs> | null;
    omit?: Prisma.user_statusOmit<ExtArgs> | null;
    include?: Prisma.user_statusInclude<ExtArgs> | null;
    where: Prisma.user_statusWhereUniqueInput;
};
export type user_statusFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_statusSelect<ExtArgs> | null;
    omit?: Prisma.user_statusOmit<ExtArgs> | null;
    include?: Prisma.user_statusInclude<ExtArgs> | null;
    where?: Prisma.user_statusWhereInput;
    orderBy?: Prisma.user_statusOrderByWithRelationInput | Prisma.user_statusOrderByWithRelationInput[];
    cursor?: Prisma.user_statusWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.User_statusScalarFieldEnum | Prisma.User_statusScalarFieldEnum[];
};
export type user_statusFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_statusSelect<ExtArgs> | null;
    omit?: Prisma.user_statusOmit<ExtArgs> | null;
    include?: Prisma.user_statusInclude<ExtArgs> | null;
    where?: Prisma.user_statusWhereInput;
    orderBy?: Prisma.user_statusOrderByWithRelationInput | Prisma.user_statusOrderByWithRelationInput[];
    cursor?: Prisma.user_statusWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.User_statusScalarFieldEnum | Prisma.User_statusScalarFieldEnum[];
};
export type user_statusFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_statusSelect<ExtArgs> | null;
    omit?: Prisma.user_statusOmit<ExtArgs> | null;
    include?: Prisma.user_statusInclude<ExtArgs> | null;
    where?: Prisma.user_statusWhereInput;
    orderBy?: Prisma.user_statusOrderByWithRelationInput | Prisma.user_statusOrderByWithRelationInput[];
    cursor?: Prisma.user_statusWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.User_statusScalarFieldEnum | Prisma.User_statusScalarFieldEnum[];
};
export type user_statusCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_statusSelect<ExtArgs> | null;
    omit?: Prisma.user_statusOmit<ExtArgs> | null;
    include?: Prisma.user_statusInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.user_statusCreateInput, Prisma.user_statusUncheckedCreateInput>;
};
export type user_statusCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.user_statusCreateManyInput | Prisma.user_statusCreateManyInput[];
    skipDuplicates?: boolean;
};
export type user_statusUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_statusSelect<ExtArgs> | null;
    omit?: Prisma.user_statusOmit<ExtArgs> | null;
    include?: Prisma.user_statusInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.user_statusUpdateInput, Prisma.user_statusUncheckedUpdateInput>;
    where: Prisma.user_statusWhereUniqueInput;
};
export type user_statusUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.user_statusUpdateManyMutationInput, Prisma.user_statusUncheckedUpdateManyInput>;
    where?: Prisma.user_statusWhereInput;
    limit?: number;
};
export type user_statusUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_statusSelect<ExtArgs> | null;
    omit?: Prisma.user_statusOmit<ExtArgs> | null;
    include?: Prisma.user_statusInclude<ExtArgs> | null;
    where: Prisma.user_statusWhereUniqueInput;
    create: Prisma.XOR<Prisma.user_statusCreateInput, Prisma.user_statusUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.user_statusUpdateInput, Prisma.user_statusUncheckedUpdateInput>;
};
export type user_statusDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_statusSelect<ExtArgs> | null;
    omit?: Prisma.user_statusOmit<ExtArgs> | null;
    include?: Prisma.user_statusInclude<ExtArgs> | null;
    where: Prisma.user_statusWhereUniqueInput;
};
export type user_statusDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.user_statusWhereInput;
    limit?: number;
};
export type user_status$usersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type user_statusDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_statusSelect<ExtArgs> | null;
    omit?: Prisma.user_statusOmit<ExtArgs> | null;
    include?: Prisma.user_statusInclude<ExtArgs> | null;
};
