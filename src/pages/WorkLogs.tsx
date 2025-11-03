import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const workLogs = [
  {
    id: 1,
    date: "2024-01-15",
    project: "Website Redesign",
    task: "Homepage layout",
    hours: 4.5,
    status: "Completed",
  },
  {
    id: 2,
    date: "2024-01-15",
    project: "Mobile App",
    task: "User authentication",
    hours: 3.0,
    status: "In Progress",
  },
  {
    id: 3,
    date: "2024-01-14",
    project: "Marketing Campaign",
    task: "Content creation",
    hours: 6.0,
    status: "Completed",
  },
  {
    id: 4,
    date: "2024-01-14",
    project: "Database Migration",
    task: "Schema design",
    hours: 5.5,
    status: "Completed",
  },
  {
    id: 5,
    date: "2024-01-13",
    project: "Website Redesign",
    task: "Color scheme selection",
    hours: 2.0,
    status: "Completed",
  },
];

const WorkLogs = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold mb-2">Work Logs</h1>
            <p className="text-muted-foreground">Track your time and activities</p>
          </div>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Log Work
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recent Work Logs</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Project</TableHead>
                  <TableHead>Task</TableHead>
                  <TableHead>Hours</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {workLogs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell className="font-medium">{log.date}</TableCell>
                    <TableCell>{log.project}</TableCell>
                    <TableCell>{log.task}</TableCell>
                    <TableCell>{log.hours}h</TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          log.status === "Completed"
                            ? "bg-green-100 text-green-800"
                            : "bg-blue-100 text-blue-800"
                        }`}
                      >
                        {log.status}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default WorkLogs;
