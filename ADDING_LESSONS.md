# Como Adicionar Mais Aulas

Este documento explica como adicionar novas aulas aos módulos existentes ou criar novos módulos.

## Estrutura de Dados

As aulas são armazenadas em `src/data/lessonsData.ts`. Cada módulo contém uma lista de aulas com as seguintes informações:

- `id`: Identificador único da aula
- `title`: Título da aula
- `description`: Descrição detalhada da aula
- `youtubeUrl`: URL do vídeo do YouTube
- `order`: Ordem de exibição da aula no módulo

## Adicionando Aulas a um Módulo Existente

1. Abra o arquivo `src/data/lessonsData.ts`
2. Encontre o módulo desejado no array `lessonsData`
3. Adicione um novo objeto de aula no array `lessons` do módulo:

```typescript
{
  id: 105,  // Use um ID único
  title: 'Aula 05 - Título da Nova Aula',
  description: 'Descrição detalhada da aula...',
  youtubeUrl: 'https://youtu.be/VIDEO_ID',
  order: 5,  // Incrementar a ordem
}
```

## Criando um Novo Módulo

1. Adicione o novo módulo ao array `modules` em `src/App.tsx`:

```typescript
{
  id: 14,
  title: 'Módulo 14',
  imageUrl: 'https://i.imgur.com/YOUR_IMAGE_URL.png',
}
```

2. Adicione as aulas do novo módulo em `src/data/lessonsData.ts`:

```typescript
{
  moduleId: 14,
  lessons: [
    {
      id: 1401,
      title: 'Aula 01 - Primeira Aula',
      description: 'Descrição da aula...',
      youtubeUrl: 'https://youtu.be/VIDEO_ID',
      order: 1,
    },
    {
      id: 1402,
      title: 'Aula 02 - Segunda Aula',
      description: 'Descrição da aula...',
      youtubeUrl: 'https://youtu.be/VIDEO_ID',
      order: 2,
    },
  ],
}
```

## URLs do YouTube

Use URLs no seguinte formato:
- `https://youtu.be/VIDEO_ID`
- `https://www.youtube.com/watch?v=VIDEO_ID`

Ambas as formas funcionam automaticamente.

## Boas Práticas

1. **IDs Únicos**: Certifique-se de que cada aula tem um ID único
2. **Ordem**: Matenha a ordem sequencial corrreta
3. **Descrições**: Forneça descrições claras e detalhadas
4. **Nomes**: Use nomes descritivos para as aulas
5. **Reorganização**: Se precisar reorganizar aulas, atualize o campo `order` e preservar os IDs

## Exemplo Completo

Para adicionar uma nova aula ao Módulo 1:

```typescript
// Em src/data/lessonsData.ts
{
  moduleId: 1,
  lessons: [
    {
      id: 101,
      title: 'Aula 01 - Introdução ao Módulo',
      description: 'Bem-vindo ao primeiro módulo!...',
      youtubeUrl: 'https://youtu.be/QTQfTFcU7NU',
      order: 1,
    },
    // ... outras aulas
    {
      id: 105,  // NOVA AULA
      title: 'Aula 05 - Tema Avançado',
      description: 'Nesta aula você aprenderá conceitos avançados...',
      youtubeUrl: 'https://youtu.be/SEU_VIDEO_ID',
      order: 5,
    },
  ],
}
```

## Testando

Após adicionar as aulas:
1. Execute `npm run build` para compilar
2. Verifique se a nova aula aparece corretamente na interface

## Suporte a Banco de Dados

As estruturas de tabelas já estão criadas no Supabase:
- `modules`: Armazena informações dos módulos
- `lessons`: Armazena informações das aulas

Você pode migrar os dados de `lessonsData.ts` para o banco de dados quando necessário.
