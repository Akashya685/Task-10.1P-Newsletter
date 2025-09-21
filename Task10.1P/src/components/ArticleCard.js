import React from 'react';
import { Card, Image, Icon } from 'semantic-ui-react';

function ArticleCard({ title, description, author, image }) {
  return (
    <Card>
      <Image src={image} wrapped ui={false} />
      <Card.Content>
        <Card.Header>{title}</Card.Header>
        <Card.Meta>{author}</Card.Meta>
        <Card.Description>{description}</Card.Description>
      </Card.Content>
      <Card.Content extra>
        <Icon name="star" color="yellow" /> 532
      </Card.Content>
    </Card>
  );
}

export default ArticleCard;
