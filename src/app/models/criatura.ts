export interface Criatura {
    id: number;
    nombre: string;
    imagen?: string;
    tipo: string;
    rareza: 'común' | 'rara' | 'legendaria';
    nivelMagia: number;
    habilidades: string[];
}
