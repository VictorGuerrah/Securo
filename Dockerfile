FROM node:24.24.0-bookworm-slim
WORKDIR /app
RUN chown node:node /app
ENV NEXT_TELEMETRY_DISABLED=1
USER node
COPY --chown=node:node package.json package-lock.json ./
RUN npm ci
COPY --chown=node:node . .
EXPOSE 3000
CMD ["npm", "run", "dev"]
