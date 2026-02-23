import { DependencyQuery } from '@contracts';

export enum FieldDataType {
  Group,
  Select,
  Date,
  Autocomplete,
  Input,
}

export enum GroupSubType {
  Step,
  Section,
  Row,
}

export enum SelectSubType {
  Dropdown,
}

export enum AutocompleteSubType {
  Employee,
}

export enum DateSubType {
  Full,
  Month,
}

export enum InputSubType {
  Text,
}

export type FormFieldData = {
  key: string;
  label: string;
  tooltip?: string;
  dependency?: DependencyQuery;
  properties?: { [key: string]: string };
  validationRules?: { [key: string]: string };
};

export type FormFieldType<T, S, E = unknown> = {
  type: T;
  subType: S;
} & E;

export type GroupFormField = FormFieldType<
  FieldDataType.Group,
  GroupSubType,
  { children: FormField[]; id: number }
>;

export type SelectFormField = FormFieldType<FieldDataType.Select, SelectSubType>;
export type DateFormField = FormFieldType<FieldDataType.Date, DateSubType>;
export type InputFormField = FormFieldType<FieldDataType.Input, InputSubType>;
export type AutocompleteFormField = FormFieldType<FieldDataType.Autocomplete, AutocompleteSubType>;

export type FormField = (
  | GroupFormField
  | SelectFormField
  | DateFormField
  | AutocompleteFormField
  | InputFormField
) &
  FormFieldData;

export type FormDefinition = {
  id: string;
  definition: FormField[];
};
