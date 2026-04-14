from django.apps import AppConfig


class AcocuntsConfig(AppConfig):
    name = 'acocunts'


    def ready(self):
        import acocunts.signals