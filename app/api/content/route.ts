import { NextResponse } from 'next/server';
import { ContentAPI } from '@/lib/content-store';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { type, data } = body;

    if (!type || !data) {
      return NextResponse.json(
        { error: 'Missing required fields: type and data' },
        { status: 400 }
      );
    }

    let result;
    switch (type) {
      case 'blog':
        result = ContentAPI.createBlog(data);
        break;
      case 'page':
        result = ContentAPI.createPage(data);
        break;
      case 'project':
        result = ContentAPI.createProject(data);
        break;
      default:
        return NextResponse.json(
          { error: 'Invalid content type. Must be blog, page, or project' },
          { status: 400 }
        );
    }

    return NextResponse.json({ success: true, data: result });
  } catch (error) {
    console.error('Error creating content:', error);
    return NextResponse.json(
      { error: 'Failed to create content' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const blogs = ContentAPI.getBlogs();
    const pages = ContentAPI.getPages();
    const projects = ContentAPI.getProjects();

    return NextResponse.json({
      blogs,
      pages,
      projects
    });
  } catch (error) {
    console.error('Error fetching content:', error);
    return NextResponse.json(
      { error: 'Failed to fetch content' },
      { status: 500 }
    );
  }
}