import { CardChoiceView, type CardChoice } from "./card-choice";
import { ColumnsView, type Columns } from "./columns";
import { InputView, type Input } from "./input";
import { PillChoiceView, type PillChoice } from "./pill-choice";
import { TextareaView, type Textarea } from "./textarea";
import { UploadFileView, type UploadFile } from "./upload-file";

export type Item =
  | CardChoice
  | Columns
  | Input
  | PillChoice
  | Textarea
  | UploadFile;

export function ItemView(item: Item) {
  switch (item.type) {
    case "cardChoice": {
      return <CardChoiceView {...item} />;
    }
    case "columns": {
      return <ColumnsView {...item} />;
    }
    case "input": {
      return <InputView {...item} />;
    }
    case "pillChoice": {
      return <PillChoiceView {...item} />;
    }
    case "textarea": {
      return <TextareaView {...item} />;
    }
    case "uploadFile": {
      return <UploadFileView {...item} />;
    }
  }
}
