import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { UserPlus, Mail, MoreVertical } from "lucide-react";

const teamMembers = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    role: "Principal Investigator",
    department: "Computer Science",
    email: "sarah.johnson@university.edu",
    projects: 5,
    status: "Active",
    avatar: "",
  },
  {
    id: 2,
    name: "Dr. Michael Chen",
    role: "Co-Investigator",
    department: "Data Science",
    email: "michael.chen@university.edu",
    projects: 3,
    status: "Active",
    avatar: "",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Research Assistant",
    department: "Computer Science",
    email: "emily.rodriguez@university.edu",
    projects: 4,
    status: "Active",
    avatar: "",
  },
  {
    id: 4,
    name: "Dr. James Wilson",
    role: "Researcher",
    department: "AI & Machine Learning",
    email: "james.wilson@university.edu",
    projects: 2,
    status: "Active",
    avatar: "",
  },
  {
    id: 5,
    name: "Sophia Martinez",
    role: "Research Assistant",
    department: "Data Science",
    email: "sophia.martinez@university.edu",
    projects: 3,
    status: "Active",
    avatar: "",
  },
  {
    id: 6,
    name: "Dr. David Kim",
    role: "Researcher",
    department: "Computer Science",
    email: "david.kim@university.edu",
    projects: 2,
    status: "On Leave",
    avatar: "",
  },
];

const Team = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold mb-2">Team Management</h1>
            <p className="text-muted-foreground">Manage your research team and collaborators</p>
          </div>
          <Button>
            <UserPlus className="w-4 h-4 mr-2" />
            Invite Member
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Members
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{teamMembers.length}</div>
              <p className="text-xs text-muted-foreground mt-1">Across all departments</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Active Projects
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground mt-1">Currently ongoing</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Departments
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4</div>
              <p className="text-xs text-muted-foreground mt-1">Cross-functional teams</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Team Members</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {teamMembers.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-accent/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={member.avatar} />
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold">{member.name}</h3>
                      <p className="text-sm text-muted-foreground">{member.role}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {member.department}
                        </Badge>
                        <Badge
                          variant={member.status === "Active" ? "default" : "secondary"}
                          className="text-xs"
                        >
                          {member.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right hidden md:block">
                      <p className="text-sm font-medium">{member.projects} Projects</p>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                        <Mail className="w-3 h-3" />
                        <span>{member.email}</span>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Team;
