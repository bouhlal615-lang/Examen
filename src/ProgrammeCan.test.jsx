
import { render, screen, fireEvent, waitFor, cleanup } from "@testing-library/react";
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import ProgrammeCan from "./ProgrammeCan";

const matchsTest = [
    {
        id: 1,
        equipe1: "Maroc",
        equipe2: "Comores",
        date: "21/12/2025",
        heure: "20:00",
        stade: "Stade Mohammed V",
        ville: "Casablanca",
    },
    {
        id: 2,
        equipe1: "Sénégal",
        equipe2: "Cameroun",
        date: "22/12/2025",
        heure: "18:00",
        stade: "Grand Stade",
        ville: "Agadir",
    },
];

describe("ProgrammeCan", () => {
    beforeEach(() => {
        vi.stubGlobal("fetch", vi.fn());
    });

    afterEach(() => {
        cleanup();
        vi.unstubAllGlobals();
    });

    it("affiche les matchs depuis l'API", async () => {
        fetch.mockResolvedValue({
            ok: true,
            json: () => Promise.resolve(matchsTest),
        });

        render(<ProgrammeCan />);

        expect(
            await screen.findByText("Maroc vs Comores")
        ).toBeInTheDocument();

        expect(
            screen.getByText("Sénégal vs Cameroun")
        ).toBeInTheDocument();
    });

    it("recherche une équipe dans equipe1", async () => {
        fetch.mockResolvedValue({
            ok: true,
            json: () => Promise.resolve(matchsTest),
        });

        render(<ProgrammeCan />);

        await screen.findByText("Maroc vs Comores");

        fireEvent.change(screen.getByLabelText(/Rechercher/), {
            target: { value: "Maroc" },
        });

        expect(screen.getByText("Maroc vs Comores")).toBeInTheDocument();
        expect(screen.queryByText("Sénégal vs Cameroun")).not.toBeInTheDocument();
    });

    it("recherche une équipe dans equipe2", async () => {
        fetch.mockResolvedValue({
            ok: true,
            json: () => Promise.resolve(matchsTest),
        });

        render(<ProgrammeCan />);

        await screen.findByText("Maroc vs Comores");

        fireEvent.change(screen.getByLabelText(/Rechercher/), {
            target: { value: "Cameroun" },
        });

        expect(screen.getByText("Sénégal vs Cameroun")).toBeInTheDocument();
        expect(screen.queryByText("Maroc vs Comores")).not.toBeInTheDocument();
    });

    it("utilise programme.json si l'API est indisponible", async () => {
        fetch
            .mockResolvedValueOnce({ ok: false })
            .mockResolvedValueOnce({
                ok: true,
                json: () => Promise.resolve(matchsTest),
            });

        render(<ProgrammeCan />);

        expect(
            await screen.findByText("Maroc vs Comores")
        ).toBeInTheDocument();

        expect(fetch).toHaveBeenCalledTimes(2);
    });
});
