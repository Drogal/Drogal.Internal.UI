# Gerar o Storybook (a imagem copia a pasta storybook-static)
yarn build:storybook

# Para construir a imagem
docker build --no-cache --platform linux/amd64 -t drogal-story-book .

# Para rodar o container (OPCIONAL)
docker create --name drogal-story-book -p 3004:3004 drogal-story-book

# Para salvar a imagem (OPCIONAL)
docker save --output drogal-story-book.tar drogal-story-book

 