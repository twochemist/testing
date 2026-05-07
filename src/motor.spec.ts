import { describe, expect, it, vi } from "vitest";
import { crearPartida, Partida } from "./model";
import {
  estaPartidaTerminada,
  generarNumeroAleatorio,
  obtenerCarta,
  sumarCartaAPartida,
  valorCarta,
} from "./motor";

describe("sumarCartaAPartida", () => {
  it("deberia marcar la partida como ganada cuando la puntuacion llega a 7.5", () => {
    const partida = {
      ...crearPartida(),
      puntuacion: 7,
    };

    const resultado = sumarCartaAPartida(partida, 10);

    expect(resultado.puntuacion).toBe(7.5);
    expect(resultado.estado).toBe("ganada");
  });

  it("deberia mantener la partida en juego cuando la puntuacion es menor que 7.5", () => {
    const partida = {
      ...crearPartida(),
      puntuacion: 4,
    };

    const resultado = sumarCartaAPartida(partida, 2);

    expect(resultado.puntuacion).toBe(6);
    expect(resultado.estado).toBe("jugando");
  });

  it("deberia marcar la partida como perdida cuando la puntuacion supera 7.5", () => {
    const partida = {
      ...crearPartida(),
      puntuacion: 7,
    };

    const resultado = sumarCartaAPartida(partida, 1);

    expect(resultado.puntuacion).toBe(8);
    expect(resultado.estado).toBe("perdida");
  });
});

describe("estaPartidaTerminada", () => {
  it("deberia devolver true cuando el jugador ha ganado la partida", () => {
    const partida: Partida = {
      ...crearPartida(),
      puntuacion: 7.5,
      estado: "ganada",
    };

    const resultado = estaPartidaTerminada(partida);

    expect(resultado).toBe(true);
  });

  it("deberia devolver false cuando la partida sigue por debajo de 7.5", () => {
    const partida = {
      ...crearPartida(),
      puntuacion: 6,
    };

    const resultado = estaPartidaTerminada(partida);

    expect(resultado).toBe(false);
  });
});

describe("generarNumeroAleatorio", () => {
  it("deberia generar el numero 1 cuando Math.random devuelve 0", () => {
    vi.spyOn(Math, "random").mockReturnValue(0);

    const resultado = generarNumeroAleatorio();

    expect(resultado).toBe(1);
  });

  it("deberia generar el numero 10 cuando Math.random devuelve un valor cercano a 1", () => {
    vi.spyOn(Math, "random").mockReturnValue(0.999);

    const resultado = generarNumeroAleatorio();

    expect(resultado).toBe(10);
  });
});

describe("obtenerCarta", () => {
  it("deberia devolver el mismo numero si el aleatorio es menor o igual que 7", () => {
    expect(obtenerCarta(1)).toBe(1);
    expect(obtenerCarta(7)).toBe(7);
  });

  it("deberia sumar 2 si el aleatorio es mayor que 7", () => {
    expect(obtenerCarta(8)).toBe(10);
    expect(obtenerCarta(9)).toBe(11);
    expect(obtenerCarta(10)).toBe(12);
  });
});

describe("valorCarta", () => {
  it("deberia devolver el valor completo para cartas entre 1 y 7", () => {
    expect(valorCarta(1)).toBe(1);
    expect(valorCarta(7)).toBe(7);
  });

  it("deberia devolver 0.5 para las figuras", () => {
    expect(valorCarta(10)).toBe(0.5);
    expect(valorCarta(11)).toBe(0.5);
    expect(valorCarta(12)).toBe(0.5);
  });
});
