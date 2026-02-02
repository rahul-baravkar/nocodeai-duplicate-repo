"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Users, Shield, Plus, Edit, Trash2, Eye, FileEdit, Settings, Database } from "lucide-react"

const  RbacTeam = () => {
  const [teams, setTeams] = useState([
    { id: "analytics", name: "Analytics Team", members: 8, apps: 3, lead: "Sarah Johnson" },
    { id: "product", name: "Product Team", members: 12, apps: 5, lead: "Mike Chen" },
    { id: "operations", name: "Operations Team", members: 6, apps: 2, lead: "Lisa Rodriguez" },
    { id: "engineering", name: "Engineering Team", members: 15, apps: 7, lead: "David Kim" },
    { id: "datascience", name: "Data Science Team", members: 5, apps: 4, lead: "Emma Wilson" },
  ])

  const [roles, setRoles] = useState([
    {
      id: "admin",
      name: "Admin",
      permissions: ["read", "write", "delete", "manage_users", "manage_apps"],
      description: "Full access to all resources",
    },
    {
      id: "editor",
      name: "Editor",
      permissions: ["read", "write"],
      description: "Can read and modify data",
    },
    {
      id: "viewer",
      name: "Viewer",
      permissions: ["read"],
      description: "Read-only access",
    },
    {
      id: "analyst",
      name: "Analyst",
      permissions: ["read", "query"],
      description: "Can read and query data",
    },
    {
      id: "data_engineer",
      name: "Data Engineer",
      permissions: ["read", "write", "manage_sources"],
      description: "Can manage data sources and pipelines",
    },
  ])

  const permissions = [
    { id: "read", name: "Read", description: "View data and applications", icon: Eye },
    { id: "write", name: "Write", description: "Create and modify data", icon: FileEdit },
    { id: "delete", name: "Delete", description: "Remove data and applications", icon: Trash2 },
    { id: "query", name: "Query", description: "Execute custom queries", icon: Database },
    { id: "manage_users", name: "Manage Users", description: "Add/remove team members", icon: Users },
    { id: "manage_apps", name: "Manage Apps", description: "Create and configure applications", icon: Settings },
    { id: "manage_sources", name: "Manage Sources", description: "Configure data sources", icon: Database },
  ]

  return (
    <div className="space-y-6 w-[1250px] m-auto mt-10 mb-10">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">RBAC & Teams</h2>
          <p className="text-gray-600">Manage role-based access control and team assignments</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 bg-transparent">
            <Plus className="w-4 h-4" />
            Add Team
          </Button>
          <Button className="gap-2">
            <Plus className="w-4 h-4" />
            Add Role
          </Button>
        </div>
      </div>

      <Tabs defaultValue="teams" className="space-y-6">
        <TabsList>
          <TabsTrigger value="teams">Teams</TabsTrigger>
          <TabsTrigger value="roles">Roles</TabsTrigger>
          <TabsTrigger value="permissions">Permissions</TabsTrigger>
          <TabsTrigger value="mapping">Team-Role Mapping</TabsTrigger>
        </TabsList>

        <TabsContent value="teams" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {teams.map((team) => (
              <Card key={team.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Users className="w-6 h-6 text-blue-600" />
                      <div>
                        <CardTitle className="text-base">{team.name}</CardTitle>
                        <p className="text-sm text-gray-500">Lead: {team.lead}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Edit className="w-4 h-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Members:</span>
                      <Badge variant="secondary">{team.members}</Badge>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Applications:</span>
                      <Badge variant="secondary">{team.apps}</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="roles" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {roles.map((role) => (
              <Card key={role.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Shield className="w-6 h-6 text-green-600" />
                      <div>
                        <CardTitle className="text-base">{role.name}</CardTitle>
                        <p className="text-sm text-gray-500">{role.description}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Edit className="w-4 h-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Permissions:</p>
                    <div className="flex flex-wrap gap-1">
                      {role.permissions.map((permission) => (
                        <Badge key={permission} variant="outline" className="text-xs">
                          {permission.replace("_", " ")}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="permissions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Available Permissions</CardTitle>
              <CardDescription>System permissions that can be assigned to roles</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {permissions.map((permission) => {
                  const Icon = permission.icon
                  return (
                    <div key={permission.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                      <Icon className="w-5 h-5 text-gray-600" />
                      <div>
                        <h3 className="font-medium">{permission.name}</h3>
                        <p className="text-sm text-gray-500">{permission.description}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="mapping" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Team-Role Mapping</CardTitle>
              <CardDescription>Assign roles to teams for different applications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="select-team">Select Team</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose team" />
                    </SelectTrigger>
                    <SelectContent>
                      {teams.map((team) => (
                        <SelectItem key={team.id} value={team.id}>
                          {team.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="select-role">Select Role</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role) => (
                        <SelectItem key={role.id} value={role.id}>
                          {role.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="select-app">Select Application</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose app" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="app-001">Customer Analytics KG</SelectItem>
                      <SelectItem value="app-002">Product Catalog Graph</SelectItem>
                      <SelectItem value="app-003">Supply Chain Network</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button>Assign Role</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Current Assignments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">Analytics Team → Admin</p>
                    <p className="text-sm text-gray-500">Customer Analytics KG</p>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">Product Team → Editor</p>
                    <p className="text-sm text-gray-500">Product Catalog Graph</p>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">Operations Team → Viewer</p>
                    <p className="text-sm text-gray-500">Supply Chain Network</p>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default RbacTeam
