import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => { window.history.replaceState(null, "", "/"); cleanup(); vi.unstubAllEnvs(); vi.useRealTimers(); vi.resetModules(); });

describe("Central de viagens sem conexão", () => {
  it("exibe as próximas viagens, links de contato e histórico", async () => {
    vi.stubEnv("VITE_SUPABASE_URL", "");
    vi.stubEnv("VITE_SUPABASE_PUBLISHABLE_KEY", "");
    vi.stubEnv("VITE_SUPABASE_ANON_KEY", "");
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-12-09T15:00:00Z"));
    const { TripsHub } = await import("../components/trips-hub");
    render(<TripsHub />);
    expect(screen.getByText("Cianorte e Maringá")).toBeInTheDocument();
    expect(screen.getByText("São José do Rio Preto")).toBeInTheDocument();
    expect(screen.getAllByRole("link", {name:/Tenho interesse/})[0]).toHaveAttribute("href",expect.stringContaining("wa.me/5534984081415"));
    fireEvent.click(screen.getByRole("button",{name:"Viagens realizadas"}));
    expect(screen.getByText("As melhores lembranças vão morar aqui")).toBeInTheDocument();
  });
  it("busca viagens sem exigir acentos e oferece estado vazio", async () => {
    vi.stubEnv("VITE_SUPABASE_URL", "");
    vi.stubEnv("VITE_SUPABASE_PUBLISHABLE_KEY", "");
    vi.stubEnv("VITE_SUPABASE_ANON_KEY", "");
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-12-09T15:00:00Z"));
    const { TripsHub } = await import("../components/trips-hub");
    render(<TripsHub />);
    const search=screen.getByRole("textbox",{name:"Buscar viagens"});
    fireEvent.change(search,{target:{value:"sao jose"}});
    expect(screen.getByText("São José do Rio Preto")).toBeInTheDocument();
    expect(screen.queryByText("Cianorte e Maringá")).not.toBeInTheDocument();
    fireEvent.change(search,{target:{value:"xyz"}});
    expect(screen.getByText("Nenhuma viagem encontrada")).toBeInTheDocument();
  });
  it("move viagens encerradas para o histórico", async () => {
    vi.stubEnv("VITE_SUPABASE_URL", "");
    vi.stubEnv("VITE_SUPABASE_PUBLISHABLE_KEY", "");
    vi.stubEnv("VITE_SUPABASE_ANON_KEY", "");
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-12-30T15:00:00Z"));
    const { TripsHub } = await import("../components/trips-hub");
    render(<TripsHub />);
    expect(screen.getByText("Novas viagens em breve")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button",{name:"Viagens realizadas"}));
    expect(screen.getByText("Cianorte e Maringá")).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole("button",{name:"Fotos e avaliações"})[0]);
    expect(screen.getByText("As fotos ainda não foram publicadas.")).toBeInTheDocument();
  });
  it("abre automaticamente a galeria da viagem indicada no link", async () => {
    vi.stubEnv("VITE_SUPABASE_URL", "");
    vi.stubEnv("VITE_SUPABASE_PUBLISHABLE_KEY", "");
    vi.stubEnv("VITE_SUPABASE_ANON_KEY", "");
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-12-30T15:00:00Z"));
    window.history.replaceState(null, "", "/?viagem=dec13#agenda");
    const { TripsHub } = await import("../components/trips-hub");
    render(<TripsHub />);
    expect(screen.getByRole("button",{name:"Viagens realizadas"})).toHaveAttribute("aria-pressed","true");
    expect(screen.getByText("As fotos ainda não foram publicadas.")).toBeInTheDocument();
  });
  it("não apresenta login fictício sem backend", async () => {
    vi.stubEnv("VITE_SUPABASE_URL", "");
    vi.stubEnv("VITE_SUPABASE_PUBLISHABLE_KEY", "");
    vi.stubEnv("VITE_SUPABASE_ANON_KEY", "");
    const { AdminPanel } = await import("../components/trips-hub");
    render(<AdminPanel />);
    expect(screen.getByText(/aguardando a conexão segura/)).toBeInTheDocument();
    expect(screen.queryByLabelText("Senha")).not.toBeInTheDocument();
  });
});
