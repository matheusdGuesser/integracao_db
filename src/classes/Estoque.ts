export class Estoque {
    id: number;
    ferramenta_id: number;
    quantidade: number;
    estoqueMinimo: number;
    localizacao: string;


    constructor(id: number, ferramenta_id: number, quantidade: number, estoqueMinimo: number, localizacao: string) {
        this.id = id;
        this.ferramenta_id = ferramenta_id;
        this.quantidade = quantidade;
        this.estoqueMinimo = estoqueMinimo;
        this.localizacao = localizacao
    }

    validar(): string | null {
        if(!this.localizacao || this.localizacao.trim() === "") {
            return "A localização do produto é obrigatória.";
        }

        if (this.ferramenta_id <= 0) {
            return "O Id do produto deve ser um número válido.";
        }

        if(this.quantidade < 0 ) {
            return "A quantidade não pode ser negativa.";
        }

        if (this.estoqueMinimo < 0) {
            return "O estoque mínimo é obrigatório."
        }

        if (this.estoqueMinimo < 0) {
            return "O estoque mínimo não pode ser negativo."
        }
        return null;
    }
}