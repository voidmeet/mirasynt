import { TableTop } from "@/components/blocks/table-top";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <TableTop title="This piece is missing" intro="The page has moved, or it was never here. The blocks still work, though." picture="mixed">
      <div className="flex flex-wrap items-center gap-7">
        <Button href="/">Go to the home page</Button>
        <Button href="/contact" look="white">Contact us</Button>
      </div>
    </TableTop>
  );
}
