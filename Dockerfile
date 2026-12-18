FROM ghcr.io/eliware/centos10-node26:latest

USER root
WORKDIR /opt/discord-template
RUN chown 10001:10001 .
USER 10001:10001

COPY --chown=10001:10001 package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY --chown=10001:10001 bin/discord-template.mjs ./bin/discord-template.mjs
COPY --chown=10001:10001 commands ./commands
COPY --chown=10001:10001 events ./events
COPY --chown=10001:10001 locales ./locales
COPY --chown=10001:10001 src ./src

EXPOSE 1030
CMD ["node", "bin/discord-template.mjs"]
