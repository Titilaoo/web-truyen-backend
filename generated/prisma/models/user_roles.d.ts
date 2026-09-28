import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type user_rolesModel = runtime.Types.Result.DefaultSelection<Prisma.$user_rolesPayload>;
export type AggregateUser_roles = {
    _count: User_rolesCountAggregateOutputType | null;
    _min: User_rolesMinAggregateOutputType | null;
    _max: User_rolesMaxAggregateOutputType | null;
};
export type User_rolesMinAggregateOutputType = {
    id: string | null;
    name: $Enums.user_roles_name | null;
};
export type User_rolesMaxAggregateOutputType = {
    id: string | null;
    name: $Enums.user_roles_name | null;
};
export type User_rolesCountAggregateOutputType = {
    id: number;
    name: number;
    _all: number;
};
export type User_rolesMinAggregateInputType = {
    id?: true;
    name?: true;
};
export type User_rolesMaxAggregateInputType = {
    id?: true;
    name?: true;
};
export type User_rolesCountAggregateInputType = {
    id?: true;
    name?: true;
    _all?: true;
};
export type User_rolesAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.user_rolesWhereInput;
    orderBy?: Prisma.user_rolesOrderByWithRelationInput | Prisma.user_rolesOrderByWithRelationInput[];
    cursor?: Prisma.user_rolesWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | User_rolesCountAggregateInputType;
    _min?: User_rolesMinAggregateInputType;
    _max?: User_rolesMaxAggregateInputType;
};
export type GetUser_rolesAggregateType<T extends User_rolesAggregateArgs> = {
    [P in keyof T & keyof AggregateUser_roles]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateUser_roles[P]> : Prisma.GetScalarType<T[P], AggregateUser_roles[P]>;
};
export type user_rolesGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.user_rolesWhereInput;
    orderBy?: Prisma.user_rolesOrderByWithAggregationInput | Prisma.user_rolesOrderByWithAggregationInput[];
    by: Prisma.User_rolesScalarFieldEnum[] | Prisma.User_rolesScalarFieldEnum;
    having?: Prisma.user_rolesScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: User_rolesCountAggregateInputType | true;
    _min?: User_rolesMinAggregateInputType;
    _max?: User_rolesMaxAggregateInputType;
};
export type User_rolesGroupByOutputType = {
    id: string;
    name: $Enums.user_roles_name;
    _count: User_rolesCountAggregateOutputType | null;
    _min: User_rolesMinAggregateOutputType | null;
    _max: User_rolesMaxAggregateOutputType | null;
};
export type GetUser_rolesGroupByPayload<T extends user_rolesGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<User_rolesGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof User_rolesGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], User_rolesGroupByOutputType[P]> : Prisma.GetScalarType<T[P], User_rolesGroupByOutputType[P]>;
}>>;
export type user_rolesWhereInput = {
    AND?: Prisma.user_rolesWhereInput | Prisma.user_rolesWhereInput[];
    OR?: Prisma.user_rolesWhereInput[];
    NOT?: Prisma.user_rolesWhereInput | Prisma.user_rolesWhereInput[];
    id?: Prisma.StringFilter<"user_roles"> | string;
    name?: Prisma.Enumuser_roles_nameFilter<"user_roles"> | $Enums.user_roles_name;
    users?: Prisma.UsersListRelationFilter;
};
export type user_rolesOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    users?: Prisma.usersOrderByRelationAggregateInput;
    _relevance?: Prisma.user_rolesOrderByRelevanceInput;
};
export type user_rolesWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    name?: $Enums.user_roles_name;
    AND?: Prisma.user_rolesWhereInput | Prisma.user_rolesWhereInput[];
    OR?: Prisma.user_rolesWhereInput[];
    NOT?: Prisma.user_rolesWhereInput | Prisma.user_rolesWhereInput[];
    users?: Prisma.UsersListRelationFilter;
}, "id" | "name">;
export type user_rolesOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    _count?: Prisma.user_rolesCountOrderByAggregateInput;
    _max?: Prisma.user_rolesMaxOrderByAggregateInput;
    _min?: Prisma.user_rolesMinOrderByAggregateInput;
};
export type user_rolesScalarWhereWithAggregatesInput = {
    AND?: Prisma.user_rolesScalarWhereWithAggregatesInput | Prisma.user_rolesScalarWhereWithAggregatesInput[];
    OR?: Prisma.user_rolesScalarWhereWithAggregatesInput[];
    NOT?: Prisma.user_rolesScalarWhereWithAggregatesInput | Prisma.user_rolesScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"user_roles"> | string;
    name?: Prisma.Enumuser_roles_nameWithAggregatesFilter<"user_roles"> | $Enums.user_roles_name;
};
export type user_rolesCreateInput = {
    id: string;
    name: $Enums.user_roles_name;
    users?: Prisma.usersCreateNestedManyWithoutRolesInput;
};
export type user_rolesUncheckedCreateInput = {
    id: string;
    name: $Enums.user_roles_name;
    users?: Prisma.usersUncheckedCreateNestedManyWithoutRolesInput;
};
export type user_rolesUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.Enumuser_roles_nameFieldUpdateOperationsInput | $Enums.user_roles_name;
    users?: Prisma.usersUpdateManyWithoutRolesNestedInput;
};
export type user_rolesUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.Enumuser_roles_nameFieldUpdateOperationsInput | $Enums.user_roles_name;
    users?: Prisma.usersUncheckedUpdateManyWithoutRolesNestedInput;
};
export type user_rolesCreateManyInput = {
    id: string;
    name: $Enums.user_roles_name;
};
export type user_rolesUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.Enumuser_roles_nameFieldUpdateOperationsInput | $Enums.user_roles_name;
};
export type user_rolesUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.Enumuser_roles_nameFieldUpdateOperationsInput | $Enums.user_roles_name;
};
export type User_rolesScalarRelationFilter = {
    is?: Prisma.user_rolesWhereInput;
    isNot?: Prisma.user_rolesWhereInput;
};
export type user_rolesOrderByRelevanceInput = {
    fields: Prisma.user_rolesOrderByRelevanceFieldEnum | Prisma.user_rolesOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type user_rolesCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
};
export type user_rolesMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
};
export type user_rolesMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
};
export type user_rolesCreateNestedOneWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.user_rolesCreateWithoutUsersInput, Prisma.user_rolesUncheckedCreateWithoutUsersInput>;
    connectOrCreate?: Prisma.user_rolesCreateOrConnectWithoutUsersInput;
    connect?: Prisma.user_rolesWhereUniqueInput;
};
export type user_rolesUpdateOneRequiredWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.user_rolesCreateWithoutUsersInput, Prisma.user_rolesUncheckedCreateWithoutUsersInput>;
    connectOrCreate?: Prisma.user_rolesCreateOrConnectWithoutUsersInput;
    upsert?: Prisma.user_rolesUpsertWithoutUsersInput;
    connect?: Prisma.user_rolesWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.user_rolesUpdateToOneWithWhereWithoutUsersInput, Prisma.user_rolesUpdateWithoutUsersInput>, Prisma.user_rolesUncheckedUpdateWithoutUsersInput>;
};
export type Enumuser_roles_nameFieldUpdateOperationsInput = {
    set?: $Enums.user_roles_name;
};
export type user_rolesCreateWithoutUsersInput = {
    id: string;
    name: $Enums.user_roles_name;
};
export type user_rolesUncheckedCreateWithoutUsersInput = {
    id: string;
    name: $Enums.user_roles_name;
};
export type user_rolesCreateOrConnectWithoutUsersInput = {
    where: Prisma.user_rolesWhereUniqueInput;
    create: Prisma.XOR<Prisma.user_rolesCreateWithoutUsersInput, Prisma.user_rolesUncheckedCreateWithoutUsersInput>;
};
export type user_rolesUpsertWithoutUsersInput = {
    update: Prisma.XOR<Prisma.user_rolesUpdateWithoutUsersInput, Prisma.user_rolesUncheckedUpdateWithoutUsersInput>;
    create: Prisma.XOR<Prisma.user_rolesCreateWithoutUsersInput, Prisma.user_rolesUncheckedCreateWithoutUsersInput>;
    where?: Prisma.user_rolesWhereInput;
};
export type user_rolesUpdateToOneWithWhereWithoutUsersInput = {
    where?: Prisma.user_rolesWhereInput;
    data: Prisma.XOR<Prisma.user_rolesUpdateWithoutUsersInput, Prisma.user_rolesUncheckedUpdateWithoutUsersInput>;
};
export type user_rolesUpdateWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.Enumuser_roles_nameFieldUpdateOperationsInput | $Enums.user_roles_name;
};
export type user_rolesUncheckedUpdateWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.Enumuser_roles_nameFieldUpdateOperationsInput | $Enums.user_roles_name;
};
export type User_rolesCountOutputType = {
    users: number;
};
export type User_rolesCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | User_rolesCountOutputTypeCountUsersArgs;
};
export type User_rolesCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.User_rolesCountOutputTypeSelect<ExtArgs> | null;
};
export type User_rolesCountOutputTypeCountUsersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.usersWhereInput;
};
export type user_rolesSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    users?: boolean | Prisma.user_roles$usersArgs<ExtArgs>;
    _count?: boolean | Prisma.User_rolesCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["user_roles"]>;
export type user_rolesSelectScalar = {
    id?: boolean;
    name?: boolean;
};
export type user_rolesOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name", ExtArgs["result"]["user_roles"]>;
export type user_rolesInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | Prisma.user_roles$usersArgs<ExtArgs>;
    _count?: boolean | Prisma.User_rolesCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $user_rolesPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "user_roles";
    objects: {
        users: Prisma.$usersPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        name: $Enums.user_roles_name;
    }, ExtArgs["result"]["user_roles"]>;
    composites: {};
};
export type user_rolesGetPayload<S extends boolean | null | undefined | user_rolesDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$user_rolesPayload, S>;
export type user_rolesCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<user_rolesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: User_rolesCountAggregateInputType | true;
};
export interface user_rolesDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['user_roles'];
        meta: {
            name: 'user_roles';
        };
    };
    findUnique<T extends user_rolesFindUniqueArgs>(args: Prisma.SelectSubset<T, user_rolesFindUniqueArgs<ExtArgs>>): Prisma.Prisma__user_rolesClient<runtime.Types.Result.GetResult<Prisma.$user_rolesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends user_rolesFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, user_rolesFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__user_rolesClient<runtime.Types.Result.GetResult<Prisma.$user_rolesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends user_rolesFindFirstArgs>(args?: Prisma.SelectSubset<T, user_rolesFindFirstArgs<ExtArgs>>): Prisma.Prisma__user_rolesClient<runtime.Types.Result.GetResult<Prisma.$user_rolesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends user_rolesFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, user_rolesFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__user_rolesClient<runtime.Types.Result.GetResult<Prisma.$user_rolesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends user_rolesFindManyArgs>(args?: Prisma.SelectSubset<T, user_rolesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$user_rolesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends user_rolesCreateArgs>(args: Prisma.SelectSubset<T, user_rolesCreateArgs<ExtArgs>>): Prisma.Prisma__user_rolesClient<runtime.Types.Result.GetResult<Prisma.$user_rolesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends user_rolesCreateManyArgs>(args?: Prisma.SelectSubset<T, user_rolesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    delete<T extends user_rolesDeleteArgs>(args: Prisma.SelectSubset<T, user_rolesDeleteArgs<ExtArgs>>): Prisma.Prisma__user_rolesClient<runtime.Types.Result.GetResult<Prisma.$user_rolesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends user_rolesUpdateArgs>(args: Prisma.SelectSubset<T, user_rolesUpdateArgs<ExtArgs>>): Prisma.Prisma__user_rolesClient<runtime.Types.Result.GetResult<Prisma.$user_rolesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends user_rolesDeleteManyArgs>(args?: Prisma.SelectSubset<T, user_rolesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends user_rolesUpdateManyArgs>(args: Prisma.SelectSubset<T, user_rolesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    upsert<T extends user_rolesUpsertArgs>(args: Prisma.SelectSubset<T, user_rolesUpsertArgs<ExtArgs>>): Prisma.Prisma__user_rolesClient<runtime.Types.Result.GetResult<Prisma.$user_rolesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends user_rolesCountArgs>(args?: Prisma.Subset<T, user_rolesCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], User_rolesCountAggregateOutputType> : number>;
    aggregate<T extends User_rolesAggregateArgs>(args: Prisma.Subset<T, User_rolesAggregateArgs>): Prisma.PrismaPromise<GetUser_rolesAggregateType<T>>;
    groupBy<T extends user_rolesGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: user_rolesGroupByArgs['orderBy'];
    } : {
        orderBy?: user_rolesGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, user_rolesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUser_rolesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: user_rolesFieldRefs;
}
export interface Prisma__user_rolesClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    users<T extends Prisma.user_roles$usersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.user_roles$usersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface user_rolesFieldRefs {
    readonly id: Prisma.FieldRef<"user_roles", 'String'>;
    readonly name: Prisma.FieldRef<"user_roles", 'user_roles_name'>;
}
export type user_rolesFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_rolesSelect<ExtArgs> | null;
    omit?: Prisma.user_rolesOmit<ExtArgs> | null;
    include?: Prisma.user_rolesInclude<ExtArgs> | null;
    where: Prisma.user_rolesWhereUniqueInput;
};
export type user_rolesFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_rolesSelect<ExtArgs> | null;
    omit?: Prisma.user_rolesOmit<ExtArgs> | null;
    include?: Prisma.user_rolesInclude<ExtArgs> | null;
    where: Prisma.user_rolesWhereUniqueInput;
};
export type user_rolesFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_rolesSelect<ExtArgs> | null;
    omit?: Prisma.user_rolesOmit<ExtArgs> | null;
    include?: Prisma.user_rolesInclude<ExtArgs> | null;
    where?: Prisma.user_rolesWhereInput;
    orderBy?: Prisma.user_rolesOrderByWithRelationInput | Prisma.user_rolesOrderByWithRelationInput[];
    cursor?: Prisma.user_rolesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.User_rolesScalarFieldEnum | Prisma.User_rolesScalarFieldEnum[];
};
export type user_rolesFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_rolesSelect<ExtArgs> | null;
    omit?: Prisma.user_rolesOmit<ExtArgs> | null;
    include?: Prisma.user_rolesInclude<ExtArgs> | null;
    where?: Prisma.user_rolesWhereInput;
    orderBy?: Prisma.user_rolesOrderByWithRelationInput | Prisma.user_rolesOrderByWithRelationInput[];
    cursor?: Prisma.user_rolesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.User_rolesScalarFieldEnum | Prisma.User_rolesScalarFieldEnum[];
};
export type user_rolesFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_rolesSelect<ExtArgs> | null;
    omit?: Prisma.user_rolesOmit<ExtArgs> | null;
    include?: Prisma.user_rolesInclude<ExtArgs> | null;
    where?: Prisma.user_rolesWhereInput;
    orderBy?: Prisma.user_rolesOrderByWithRelationInput | Prisma.user_rolesOrderByWithRelationInput[];
    cursor?: Prisma.user_rolesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.User_rolesScalarFieldEnum | Prisma.User_rolesScalarFieldEnum[];
};
export type user_rolesCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_rolesSelect<ExtArgs> | null;
    omit?: Prisma.user_rolesOmit<ExtArgs> | null;
    include?: Prisma.user_rolesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.user_rolesCreateInput, Prisma.user_rolesUncheckedCreateInput>;
};
export type user_rolesCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.user_rolesCreateManyInput | Prisma.user_rolesCreateManyInput[];
    skipDuplicates?: boolean;
};
export type user_rolesUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_rolesSelect<ExtArgs> | null;
    omit?: Prisma.user_rolesOmit<ExtArgs> | null;
    include?: Prisma.user_rolesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.user_rolesUpdateInput, Prisma.user_rolesUncheckedUpdateInput>;
    where: Prisma.user_rolesWhereUniqueInput;
};
export type user_rolesUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.user_rolesUpdateManyMutationInput, Prisma.user_rolesUncheckedUpdateManyInput>;
    where?: Prisma.user_rolesWhereInput;
    limit?: number;
};
export type user_rolesUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_rolesSelect<ExtArgs> | null;
    omit?: Prisma.user_rolesOmit<ExtArgs> | null;
    include?: Prisma.user_rolesInclude<ExtArgs> | null;
    where: Prisma.user_rolesWhereUniqueInput;
    create: Prisma.XOR<Prisma.user_rolesCreateInput, Prisma.user_rolesUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.user_rolesUpdateInput, Prisma.user_rolesUncheckedUpdateInput>;
};
export type user_rolesDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_rolesSelect<ExtArgs> | null;
    omit?: Prisma.user_rolesOmit<ExtArgs> | null;
    include?: Prisma.user_rolesInclude<ExtArgs> | null;
    where: Prisma.user_rolesWhereUniqueInput;
};
export type user_rolesDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.user_rolesWhereInput;
    limit?: number;
};
export type user_roles$usersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type user_rolesDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_rolesSelect<ExtArgs> | null;
    omit?: Prisma.user_rolesOmit<ExtArgs> | null;
    include?: Prisma.user_rolesInclude<ExtArgs> | null;
};
