# Drogal Internal UI

Biblioteca de componentes React dos sistemas internos da Drogal. Os componentes são feitos sobre o [PrimeReact](https://primereact.org/) e já vêm com o tema, os ícones e as fontes da Drogal.

> ## ⚠️ ATENÇÃO: este pacote é PÚBLICO
>
> Qualquer pessoa na internet pode baixar e ler tudo o que é publicado aqui.
>
> **NUNCA coloque no código, nas stories ou neste README:**
>
> - senhas, tokens ou chaves de API
> - endereços internos (servidores, APIs, bancos de dados)
> - dados reais de clientes ou funcionários
>
> Publicou algo por engano? Troque a senha ou o token na hora. Apagar a versão do npm não resolve, porque alguém já pode ter baixado.
>
> [Por que o pacote é público](#por-que-o-pacote-é-público)

- [Como usar no seu projeto](#como-usar-no-seu-projeto)
- [Componentes](#componentes)
- [Como desenvolver a lib](#como-desenvolver-a-lib)
- [Como publicar uma versão](#como-publicar-uma-versão)

## Como usar no seu projeto

A lib usa React 19.

### 1. Instale o pacote

```bash
yarn add @drogal/drogal.internal.ui
```

### 2. Importe os estilos

Uma vez só, no arquivo de entrada do projeto (ex.: `main.tsx`):

```tsx
import '@drogal/drogal.internal.ui/theme.css';
import '@drogal/drogal.internal.ui/outlined-icons.css';
import '@drogal/drogal.internal.ui/rounded-icons.css'; // só se usar os ícones rounded
```

### 3. Use os componentes

```tsx
import { Button, Icon, InputText } from '@drogal/drogal.internal.ui';

export const BuscaCliente = () => (
  <div className="flex align-items-end gap-3">
    <InputText title="Cliente" placeholder="Nome ou CPF" />
    <Button label="Buscar" icon="drg-icon drg-outlined-search" />
    <Icon name="drg-rounded-person" className="text-xl" />
  </div>
);
```

O `theme.css` já inclui as classes utilitárias do PrimeFlex (`flex`, `gap-3`, `p-3`...), então não é preciso instalar o `primeflex`.

### Ícones

O nome do ícone é `drg-outlined-<nome>` ou `drg-rounded-<nome>`. A lista completa está na página de ícones do Storybook.

### Migrando do pacote antigo

O pacote `drogal.internal.ui` (sem o `@drogal/`) foi removido do npm. Se o projeto ainda usa esse nome:

```bash
yarn remove drogal.internal.ui
yarn add @drogal/drogal.internal.ui
```

Depois, troque `drogal.internal.ui` por `@drogal/drogal.internal.ui` em todos os imports, inclusive nos de CSS. Confira no [histórico de versões](src/stories/Releases.mdx) o que mudou desde a versão que o projeto usava.

## Componentes

As props e os exemplos de cada componente estão no Storybook (`yarn dev`).

| Categoria | Componentes |
| --- | --- |
| Formulário | `Calendar`, `Dropdown`, `Editor`, `FileUpload`, `IconField`, `InputIcon`, `InputNumber`, `InputPassword`, `InputSwitch`, `InputText`, `InputTextArea`, `MultiSelect`, `OptionCard`, `SelectButton` |
| Ações e navegação | `Button`, `Menu`, `Paginator`, `SideMenu`, `TabMenu`, `TabView`, `TabPanel` |
| Dados | `Avatar`, `Badge`, `Column`, `DataTable`, `DescriptionList`, `Icon`, `StatusIndicator`, `SummaryStat`, `Tag` |
| Avisos e estados | `Dialog`, `EmptyState`, `Message`, `ProcessSteps`, `ProgressBar`, `Result`, `Skeleton`, `Toast`, `ToolTip` |
| Estrutura de página | `Accordion`, `AccordionTab`, `AuthLayout`, `BgFrame`, `Header`, `PageHeader` |

Tudo o que a lib exporta, incluindo os tipos, está em [`src/index.ts`](src/index.ts).

## Como desenvolver a lib

Requisitos: Node 20.19+ ou 22.12+ e Yarn 1.

```bash
yarn install
yarn dev
```

O Storybook abre em `http://localhost:6006`.

### Scripts

| Comando | O que faz |
| --- | --- |
| `yarn dev` | Abre o Storybook em modo de desenvolvimento |
| `yarn build:style` | Gera o `src/theme.css` a partir do Sass |
| `yarn build:icons` | Gera os CSS de ícones a partir dos SVGs |
| `yarn build:package` | Gera o pacote completo em `dist` |
| `yarn build:storybook` | Gera o Storybook estático em `storybook-static` |
| `yarn release:patch` | Sobe a versão e cria o commit e a tag |
| `yarn deploy` | Publica no npm o que estiver em `dist` |
| `yarn update:tags` | Envia os commits e as tags para o GitHub |

### Testes

As stories rodam como testes no Chromium, com o Vitest. Na primeira vez, instale o navegador:

```bash
npx playwright install chromium
```

Depois, rode:

```bash
npx vitest run
```

### Estrutura

```text
src/
  components/      componentes da lib
  icons/           SVGs e enums dos ícones (outlined e rounded)
  stories/         páginas e exemplos do Storybook
  styles/          tema em Sass
  types/           tipos do PrimeReact usados pela lib
  index.ts         o que a lib exporta
scripts/           scripts usados no build
```

Não edite à mão `src/theme.css`, `src/outlined-icons.css` e `src/rounded-icons.css`. Eles são gerados, mas vão para o Git.

### Criar um componente

1. Crie o componente em `src/components/<Nome>/index.tsx`.
2. Se tiver estilo próprio, crie o arquivo em `src/styles/core/components/`, importe em `src/styles/core/_components.scss` e rode `yarn build:style`.
3. Exporte o componente e os tipos em `src/index.ts`.
4. Crie a story em `src/stories/DrogalInternalUI/DS/<Nome>/<Nome>.stories.tsx`.

O Storybook lê o CSS já gerado. Por isso, rode `yarn build:style` a cada mudança no Sass.

### Adicionar um ícone

1. Coloque o SVG em `src/icons/outlined` ou `src/icons/rounded`. O nome do arquivo vira o nome do ícone.
2. Acrescente o ícone no enum da mesma pasta (`EnumOutlinedIcon.ts` ou `EnumRoundedIcon.ts`). Essa parte é manual.
3. Rode `yarn build:icons`.

## Como publicar uma versão

### Por que o pacote é público

O pacote está como `public` no npm porque os projetos não conseguem instalar um pacote privado sem um token de acesso e um plano pago do npm. Não mude o `access` nem o `private` no `package.json`.

### Passo a passo

É preciso ter acesso de publicação ao pacote no npm. O token fica no `.npmrc` local, que não vai para o Git.

1. **Confira se não há senhas, tokens, endereços internos ou dados reais no que vai ser publicado.**
2. Descreva as mudanças no topo de [`src/stories/Releases.mdx`](src/stories/Releases.mdx), já com o número da nova versão.
3. Gere o pacote:

   ```bash
   yarn build:package
   ```

4. Faça o commit de tudo, inclusive dos CSS gerados. O próximo passo falha se houver mudança sem commit.
5. Suba a versão:

   ```bash
   yarn release:patch
   ```

6. Publique. Quando o Yarn perguntar a nova versão, aperte Enter para manter a atual:

   ```bash
   yarn deploy
   ```

7. Envie o commit e a tag:

   ```bash
   yarn update:tags
   ```

O `yarn deploy` não faz o build. Sem o passo 3, ele publica o `dist` antigo.

Para gerar a imagem Docker do Storybook, veja o [guia de Docker](README-STORYBOOK.md).
