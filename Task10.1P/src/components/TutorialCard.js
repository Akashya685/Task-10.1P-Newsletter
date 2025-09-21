import React from 'react';
import { Card, Image, Icon } from 'semantic-ui-react';

function TutorialCard({ title, description, author, image }) {
  return (
    <Card>
      <Image
        src={image}
        wrapped
        ui={false}
        style={{ width: '300px', height: '300px', objectFit: 'cover', margin: '0 auto' }}
        onError={(e) => { e.target.src = "https://picsum.photos/201" }}
      />
      <Card.Content>
        <Card.Header>{title}</Card.Header>
        <Card.Description>{description}</Card.Description>
      </Card.Content>
      <Card.Content extra>
        <Icon name="star" color="yellow" /> 1000!!! by {author}
      </Card.Content>
    </Card>
  );
}

export default TutorialCard;
