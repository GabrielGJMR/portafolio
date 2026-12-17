"""agregar logo_image_id a projects

Revision ID: 8443ae00351e
Revises: baaf1106a6c2
Create Date: 2026-12-17 14:03:26.489847

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '8443ae00351e'
down_revision: Union[str, Sequence[str], None] = 'baaf1106a6c2'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    op.add_column('projects', sa.Column('logo_image_id', sa.Integer(), nullable=True))
    op.create_foreign_key(
        'fk_projects_logo_image_id_images', 'projects', 'images', ['logo_image_id'], ['id'], ondelete='SET NULL'
    )


def downgrade() -> None:
    """Downgrade schema."""
    op.drop_constraint('fk_projects_logo_image_id_images', 'projects', type_='foreignkey')
    op.drop_column('projects', 'logo_image_id')
