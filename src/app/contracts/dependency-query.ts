export type DependencyPrimitive = string | number | boolean | null;

export type DependencyLogicalOperators = {
  $and?: DependencyQuery[];
  $or?: DependencyQuery[];
};

export type DependecyExpression = {
  [key: string]: DependencyPrimitive | DependencyQuery[];
};

export type DependencyQuery = DependecyExpression & DependencyLogicalOperators;
