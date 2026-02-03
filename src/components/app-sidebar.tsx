import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  FolderOpen,
  Library,
  Plus,
  Sparkles,
  Clock,
  BookMarked,
  Settings,
} from "lucide-react";

// Types
interface Category {
  id: string;
  name: string;
  color: CategoryColor;
}

interface Book {
  id: string;
  title: string;
  author: string;
  categoryId?: string;
  progress: number;
  lastReadAt?: Date;
  coverUrl?: string;
}

type CategoryColor =
  | "red"
  | "orange"
  | "yellow"
  | "green"
  | "blue"
  | "purple"
  | "pink";

type ViewType = "all" | "reading" | "category";

// Color mappings
const categoryColors: Record<CategoryColor, string> = {
  red: "bg-red-500",
  orange: "bg-orange-500",
  yellow: "bg-yellow-500",
  green: "bg-green-500",
  blue: "bg-blue-500",
  purple: "bg-purple-500",
  pink: "bg-pink-500",
};

const colorOptions: { value: CategoryColor; label: string }[] = [
  { value: "red", label: "Vermelho" },
  { value: "orange", label: "Laranja" },
  { value: "yellow", label: "Amarelo" },
  { value: "green", label: "Verde" },
  { value: "blue", label: "Azul" },
  { value: "purple", label: "Roxo" },
  { value: "pink", label: "Rosa" },
];

// Mock data - replace with real state management
const mockCategories: Category[] = [
  { id: "1", name: "Fantasia", color: "purple" },
  { id: "2", name: "Romance", color: "pink" },
  { id: "3", name: "Ficção Científica", color: "blue" },
];

const mockBooks: Book[] = [
  {
    id: "1",
    title: "O Senhor dos Anéis",
    author: "J.R.R. Tolkien",
    categoryId: "1",
    progress: 45,
    lastReadAt: new Date(),
  },
  {
    id: "2",
    title: "Orgulho e Preconceito",
    author: "Jane Austen",
    categoryId: "2",
    progress: 80,
    lastReadAt: new Date(Date.now() - 86400000),
  },
  {
    id: "3",
    title: "Duna",
    author: "Frank Herbert",
    categoryId: "3",
    progress: 20,
  },
  { id: "4", title: "1984", author: "George Orwell", progress: 100 },
];

const AppSidebar = () => {
  const [categoriesOpen, setCategoriesOpen] = useState(true);
  const [continueReadingOpen, setContinueReadingOpen] = useState(true);
  const [newCategoryOpen, setNewCategoryOpen] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [newCategoryColor, setNewCategoryColor] =
    useState<CategoryColor>("blue");
  const [activeView, setActiveView] = useState<ViewType>("all");
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);

  // Mock state - replace with real state
  const categories = mockCategories;
  const books = mockBooks;

  const getBooksByCategory = (categoryId: string) => {
    return books.filter((book) => book.categoryId === categoryId);
  };

  const getBooksInProgress = () => {
    return books
      .filter(
        (book) => book.progress > 0 && book.progress < 100 && book.lastReadAt
      )
      .sort(
        (a, b) =>
          (b.lastReadAt?.getTime() || 0) - (a.lastReadAt?.getTime() || 0)
      );
  };

  const handleViewChange = (view: ViewType, categoryId?: string) => {
    setActiveView(view);
    setActiveCategoryId(categoryId || null);
  };

  const isActive = (view: ViewType, categoryId?: string) => {
    if (view === "category") {
      return activeView === "category" && activeCategoryId === categoryId;
    }
    return activeView === view;
  };

  const handleCreateCategory = () => {
    if (newCategoryName.trim()) {
      // TODO: Add real category creation logic
      console.log("Creating category:", {
        name: newCategoryName,
        color: newCategoryColor,
      });
      setNewCategoryName("");
      setNewCategoryColor("blue");
      setNewCategoryOpen(false);
    }
  };

  const booksInProgress = getBooksInProgress();

  return (
    <Sidebar className="border-r border-sidebar-border/50 overflow-hidden">
      {/* Header */}
      <SidebarHeader className="p-3 border-sidebar-border/50">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center shadow-sm">
            <Sparkles className="w-4 h-4 text-primary" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-semibold text-sidebar-foreground truncate">
              Timer Reader
            </span>
            <span className="text-xs text-muted-foreground truncate">
              {books.length} livros
            </span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2 overflow-x-hidden">
        {/* Main Navigation */}
        <SidebarGroup className="py-2">
          <SidebarGroupContent>
            <SidebarMenu>
              {/* All Books */}
              <SidebarMenuItem>
                <SidebarMenuButton
                  onClick={() => handleViewChange("all")}
                  isActive={isActive("all")}
                  className="transition-all duration-200"
                >
                  <Library className="w-4 h-4" />
                  <span>Todos os Livros</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>


        {/* Continue Reading */}
        <SidebarGroup className="py-2">
          <Collapsible
            open={continueReadingOpen}
            onOpenChange={setContinueReadingOpen}
          >
            <CollapsibleTrigger className="w-full flex items-center gap-2 px-2 py-2 rounded-lg text-sm text-sidebar-foreground hover:bg-sidebar-accent/50 transition-all duration-200">
              <BookOpen className="w-4 h-4 text-primary flex-shrink-0" />
              <span className="font-medium truncate">Continuar Lendo</span>
              {continueReadingOpen ? (
                <ChevronDown className="w-4 h-4 ml-auto text-muted-foreground" />
              ) : (
                <ChevronRight className="w-4 h-4 ml-auto text-muted-foreground" />
              )}
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-1 space-y-1">
              {booksInProgress.length > 0 ? (
                booksInProgress.map((book) => (
                  <button
                    key={book.id}
                    onClick={() => handleViewChange("reading")}
                    className={cn(
                      "w-full flex items-center gap-2 px-2 py-2 rounded-lg text-sm transition-all duration-200 group min-w-0",
                      "text-sidebar-foreground hover:bg-sidebar-accent/50"
                    )}
                  >
                    <div className="w-7 h-9 rounded bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center flex-shrink-0">
                      <BookMarked className="w-3 h-3 text-primary/70" />
                    </div>
                    <div className="flex flex-col items-start min-w-0 flex-1">
                      <span className="truncate w-full text-left text-xs font-medium">
                        {book.title}
                      </span>
                      <div className="flex items-center gap-1.5 w-full">
                        <div className="flex-1 h-1 bg-sidebar-accent rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary/70 rounded-full transition-all duration-300"
                            style={{ width: `${book.progress}%` }}
                          />
                        </div>
                        <span className="text-[10px] text-muted-foreground flex-shrink-0">
                          {book.progress}%
                        </span>
                      </div>
                    </div>
                  </button>
                ))
              ) : (
                <div className="px-3 py-4 text-center">
                  <Clock className="w-8 h-8 mx-auto text-muted-foreground/50 mb-2" />
                  <p className="text-xs text-muted-foreground">
                    Nenhum livro em andamento
                  </p>
                </div>
              )}
            </CollapsibleContent>
          </Collapsible>
        </SidebarGroup>


        {/* Categories */}
        <SidebarGroup className="py-2">
          <Collapsible open={categoriesOpen} onOpenChange={setCategoriesOpen}>
            <CollapsibleTrigger className="w-full flex items-center gap-2 px-2 py-2 rounded-lg text-sm text-sidebar-foreground hover:bg-sidebar-accent/50 transition-all duration-200">
              <FolderOpen className="w-4 h-4 text-primary flex-shrink-0" />
              <span className="font-medium truncate">Categorias</span>
              {categoriesOpen ? (
                <ChevronDown className="w-4 h-4 ml-auto text-muted-foreground" />
              ) : (
                <ChevronRight className="w-4 h-4 ml-auto text-muted-foreground" />
              )}
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-1 space-y-1">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleViewChange("category", category.id)}
                  className={cn(
                    "w-full flex items-center gap-2 px-2 py-2 rounded-lg text-sm transition-all duration-200 min-w-0",
                    isActive("category", category.id)
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground hover:bg-sidebar-accent/50"
                  )}
                >
                  <div
                    className={cn(
                      "w-2 h-2 rounded-full flex-shrink-0",
                      categoryColors[category.color]
                    )}
                  />
                  <span className="truncate flex-1">{category.name}</span>
                  <span className="text-xs text-muted-foreground flex-shrink-0">
                    {getBooksByCategory(category.id).length}
                  </span>
                </button>
              ))}

              {/* Add Category */}
              <Dialog open={newCategoryOpen} onOpenChange={setNewCategoryOpen}>
                <DialogTrigger asChild>
                  <button className="w-full flex items-center gap-2 px-2 py-2 rounded-lg text-sm text-muted-foreground hover:text-sidebar-foreground hover:bg-sidebar-accent/50 transition-all duration-200">
                    <Plus className="w-4 h-4 flex-shrink-0" />
                    <span className="truncate">Nova Categoria</span>
                  </button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Criar Nova Categoria</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 pt-4">
                    <div className="space-y-2">
                      <Label htmlFor="category-name">Nome</Label>
                      <Input
                        id="category-name"
                        value={newCategoryName}
                        onChange={(e) => setNewCategoryName(e.target.value)}
                        placeholder="Ex: Fantasia, Romance..."
                        className="focus-visible:ring-primary"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Cor</Label>
                      <div className="flex gap-2 flex-wrap">
                        {colorOptions.map((option) => (
                          <button
                            key={option.value}
                            onClick={() => setNewCategoryColor(option.value)}
                            className={cn(
                              "w-8 h-8 rounded-full transition-all duration-200",
                              categoryColors[option.value],
                              newCategoryColor === option.value
                                ? "ring-2 ring-offset-2 ring-primary ring-offset-background scale-110"
                                : "opacity-60 hover:opacity-100 hover:scale-105"
                            )}
                            title={option.label}
                          />
                        ))}
                      </div>
                    </div>
                    <Button onClick={handleCreateCategory} className="w-full">
                      Criar Categoria
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </CollapsibleContent>
          </Collapsible>
        </SidebarGroup>
      </SidebarContent>

      {/* Footer */}
      <SidebarFooter className="p-2 border-t border-sidebar-border/50">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton className="text-muted-foreground hover:text-sidebar-foreground">
              <Settings className="w-4 h-4" />
              <span>Configurações</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
};

export { AppSidebar };
