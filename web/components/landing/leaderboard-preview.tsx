import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const placeholderRows = [1, 2, 3, 4];

export function LeaderboardPreview() {
  return (
    <div className="mt-12 overflow-hidden rounded-xl border border-border bg-card/75 shadow-[0_24px_90px_rgba(0,0,0,0.28)]">
      <div className="flex flex-col gap-4 border-b border-border px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-heading text-lg">Professional ranking</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Proposed information architecture
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge
            variant="secondary"
            className="border border-border bg-secondary text-muted-foreground"
          >
            1v1
          </Badge>
          <Badge
            variant="secondary"
            className="border border-border bg-secondary text-muted-foreground"
          >
            Retold
          </Badge>
        </div>
      </div>

      <Table>
        <TableHeader>
          <TableRow className="border-border bg-background/35 hover:bg-background/35">
            <TableHead className="w-20 px-5 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground">
              Rank
            </TableHead>
            <TableHead className="min-w-56 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground">
              Professional
            </TableHead>
            <TableHead className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground">
              Pro rating
            </TableHead>
            <TableHead className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground">
              Ladder Elo
            </TableHead>
            <TableHead className="px-5 text-right font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground">
              Status
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {placeholderRows.map((position) => (
            <TableRow
              key={position}
              className="h-[4.75rem] border-border/80 hover:bg-primary/[0.035]"
            >
              <TableCell className="px-5 font-mono text-sm text-primary">
                {String(position).padStart(2, "0")}
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-3">
                  <span className="size-9 rounded-full border border-primary/15 bg-secondary" />
                  <div>
                    <div className="h-2.5 w-28 rounded-full bg-foreground/12" />
                    <div className="mt-2 h-1.5 w-16 rounded-full bg-foreground/6" />
                  </div>
                </div>
              </TableCell>
              <TableCell className="font-mono text-muted-foreground">
                —
              </TableCell>
              <TableCell className="font-mono text-muted-foreground">
                —
              </TableCell>
              <TableCell className="px-5 text-right">
                <Badge
                  variant="outline"
                  className="border-border font-normal text-muted-foreground"
                >
                  Awaiting verified data
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableCaption className="sr-only">
          Placeholder preview of the future Talaria professional leaderboard.
          No real player or rating data is displayed.
        </TableCaption>
      </Table>
    </div>
  );
}
